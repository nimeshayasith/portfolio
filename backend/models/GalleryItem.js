const mongoose = require('mongoose');

const GalleryItemSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String },
  image: { type: String, required: true },
  imagePublicId: { type: String },
  category: {
    type: String,
    enum: ['university', 'winning', 'extracurricular', 'memories', 'competition'],
    default: 'memories',
  },
  date: { type: Date },
  order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('GalleryItem', GalleryItemSchema);
