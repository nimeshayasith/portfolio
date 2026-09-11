const mongoose = require('mongoose');

const LibraryItemSchema = new mongoose.Schema({
  title:       { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  type: {
    type: String,
    enum: ['pdf', 'presentation', 'report', 'other'],
    default: 'pdf',
  },
  category: {
    type: String,
    enum: ['university', 'project', 'research', 'seminar', 'competition', 'other'],
    default: 'university',
  },
  fileUrl:      { type: String, required: true },
  filePublicId: { type: String },
  thumbnailUrl: { type: String },        // optional cover image
  thumbnailPublicId: { type: String },
  tags:   { type: [String], default: [] },
  date:   { type: Date },
  order:  { type: Number, default: 0 },
  downloadable: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('LibraryItem', LibraryItemSchema);
