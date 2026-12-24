const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { verifyAdmin } = require('../middleware/VerifyAdmin');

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
  storage: cloudinaryConfigured
    ? multer.memoryStorage()
    : multer.diskStorage({
        destination: function (req, file, cb) {
          const uploadPath = path.join(__dirname, '..', 'uploads');
          if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });
          }
          cb(null, uploadPath);
        },
        filename: function (req, file, cb) {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = path.extname(file.originalname).toLowerCase();
          cb(null, 'elaura-' + uniqueSuffix + ext);
        },
      }),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: fileFilter,
});

async function storeImage(req, file) {
  if (cloudinaryConfigured) {
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: 'elaura/products', resource_type: 'image' },
        (error, uploaded) => (error ? reject(error) : resolve(uploaded))
      );
      stream.end(file.buffer);
    });
    return result.secure_url;
  }
  const baseUrl =
    process.env.PUBLIC_BASE_URL || `${req.protocol}://${req.get('host')}`;
  return `${baseUrl}/uploads/${file.filename}`;
}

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
