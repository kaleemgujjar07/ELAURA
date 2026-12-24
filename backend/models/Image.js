const mongoose = require('mongoose');
const { Schema } = mongoose;

// Product photos stored in MongoDB so uploads work without any external
// image service keys. Served publicly via GET /upload/image/:id
const imageSchema = new Schema(
  {
    data: { type: Buffer, required: true },
    contentType: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Image', imageSchema);
