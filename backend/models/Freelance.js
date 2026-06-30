const mongoose = require('mongoose');

const FreelanceSchema = new mongoose.Schema({
  title:           { type: String, required: true, trim: true },
  description:     { type: String, required: true },
  longDescription: { type: String },
  clientName:      { type: String },           // e.g. "Yasas Enterprises"
  clientType:      { type: String },           // e.g. "Hardware business"
  projectType: {
    type: String,
    enum: ['wordpress', 'portfolio', 'web-app', 'desktop-app', 'e-commerce', 'other'],
    default: 'other',
  },
  image:           { type: String, default: '' },
  imagePublicId:   { type: String },
  screenshots:     [{ url: String, publicId: String, caption: String }],
  techStack:       [{ type: String }],
  liveUrl:         { type: String },
  githubUrl:       { type: String },
  outcome:         { type: String },
  paid:            { type: Boolean, default: false },
  featured:        { type: Boolean, default: false },
  order:           { type: Number, default: 0 },
  status:          { type: String, enum: ['active', 'archived'], default: 'active' },
}, { timestamps: true });

module.exports = mongoose.model('Freelance', FreelanceSchema);
