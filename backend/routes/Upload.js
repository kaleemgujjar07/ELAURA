const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { verifyAdmin } = require('../middleware/VerifyAdmin');
const Image = require('../models/Image');
const heroVideoBase64 = require('../assets/heroVideo');
let heroVideoBuffer = null;

const router = express.Router();

// Image storage: Cloudinary in production (permanent URLs, survives
// redeploys), local disk as a fallback for development when the
// CLOUDINARY_* env vars are not set.
const cloudName = (process.env.CLOUDINARY_CLOUD_NAME || '').trim();
const cloudKey = (process.env.CLOUDINARY_API_KEY || '').trim();
const cloudSecret = (process.env.CLOUDINARY_API_SECRET || '').trim();
const cloudinaryConfigured = Boolean(cloudName && cloudKey && cloudSecret);

let cloudinary = null;
if (cloudinaryConfigured) {
  cloudinary = require('cloudinary').v2;
  cloudinary.config({
    cloud_name: cloudName,
    api_key: cloudKey,
    api_secret: cloudSecret,
    secure: true,
  });
}

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|webp|avif/;
  const ext = path.extname(file.originalname).toLowerCase();
  const mime = file.mimetype;
  if (allowedTypes.test(ext) && allowedTypes.test(mime)) {
    return cb(null, true);
  }
  cb(new Error('Only image files (JPG, PNG, WEBP, AVIF) are allowed!'));
};

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: fileFilter,
});

async function storeImage(req, file) {
  if (cloudinaryConfigured) {
    try {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'elaura/products', resource_type: 'image' },
          (error, uploaded) => (error ? reject(error) : resolve(uploaded))
        );
        stream.end(file.buffer);
      });
      return result.secure_url;
    } catch (err) {
      console.log('Cloudinary upload failed, storing in database:', err.message);
    }
  }
  const image = await Image.create({ data: file.buffer, contentType: file.mimetype });
  const baseUrl =
    (process.env.PUBLIC_BASE_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
  return `${baseUrl}/upload/image/${image._id}`;
}

// GET /upload/hero-video - homepage model showcase video
router.get('/hero-video', (req, res) => {
  if (!heroVideoBuffer) heroVideoBuffer = Buffer.from(heroVideoBase64, 'base64');
  const range = req.headers.range;
  if (range) {
    const [startStr, endStr] = range.replace(/bytes=/, '').split('-');
    const start = parseInt(startStr, 10) || 0;
    const end = endStr ? parseInt(endStr, 10) : heroVideoBuffer.length - 1;
    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${heroVideoBuffer.length}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': end - start + 1,
      'Content-Type': 'video/mp4',
      'Cache-Control': 'public, max-age=31536000, immutable',
    });
    return res.end(heroVideoBuffer.subarray(start, end + 1));
  }
  res.set('Content-Type', 'video/mp4');
  res.set('Cache-Control', 'public, max-age=31536000, immutable');
  return res.send(heroVideoBuffer);
});

// GET /upload/image/:id - public product photo stored in MongoDB
router.get('/image/:id', async (req, res) => {
  try {
    const image = await Image.findById(req.params.id);
    if (!image) return res.status(404).json({ message: 'Image not found' });
    res.set('Content-Type', image.contentType);
    res.set('Cache-Control', 'public, max-age=31536000, immutable');
    return res.send(image.data);
  } catch (err) {
    return res.status(404).json({ message: 'Image not found' });
  }
});

// POST /upload/single - admin only
router.post('/single', verifyAdmin, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image file uploaded' });
    }
    const imageUrl = await storeImage(req, req.file);
    res.status(200).json({ success: true, url: imageUrl });
  } catch (err) {
    console.log('Image upload error:', err.message);
    res.status(500).json({ message: err.message });
  }
});

// POST /upload/multiple - admin only, up to 5 images
router.post(
  '/multiple',
  verifyAdmin,
  upload.array('images', 5),
  async (req, res) => {
    try {
      if (!req.files || req.files.length === 0) {
        return res.status(400).json({ message: 'No image files uploaded' });
      }
      const urls = [];
      for (const file of req.files) {
        urls.push(await storeImage(req, file));
      }
      res.status(200).json({ success: true, urls: urls });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
);

module.exports = router;
