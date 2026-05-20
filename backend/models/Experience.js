const mongoose = require('mongoose');

const ExperienceSchema = new mongoose.Schema({
  company: { type: String, required: true },
  role: { type: String, required: true },
  type: { type: String, enum: ['full-time', 'internship', 'contract', 'freelance'], default: 'internship' },
  startDate: { type: Date, required: true },
  endDate: { type: Date },
  current: { type: Boolean, default: false },
  description: { type: String },
  achievements: [{ type: String }],
  techStack: [{ type: String }],
  logo: { type: String },
  photos: [{ url: String, publicId: String, caption: String }],
  order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Experience', ExperienceSchema);
