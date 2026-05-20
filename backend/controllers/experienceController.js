const Experience = require('../models/Experience');
const { cloudinary } = require('../config/cloudinary');

exports.getExperiences = async (req, res) => {
  const experiences = await Experience.find().sort({ order: 1, startDate: -1 });
  res.json({ success: true, experiences });
};

exports.getExperience = async (req, res) => {
  const experience = await Experience.findById(req.params.id);
  if (!experience) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, experience });
};

exports.createExperience = async (req, res) => {
  const experience = await Experience.create(req.body);
  res.status(201).json({ success: true, experience });
};

exports.updateExperience = async (req, res) => {
  const experience = await Experience.findByIdAndUpdate(req.params.id, req.body, {
    new: true, runValidators: true,
  });
  if (!experience) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, experience });
};

exports.deleteExperience = async (req, res) => {
  const experience = await Experience.findById(req.params.id);
  if (!experience) return res.status(404).json({ success: false, message: 'Not found' });
  await experience.deleteOne();
  res.json({ success: true, message: 'Deleted' });
};

exports.addPhoto = async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file' });
  const experience = await Experience.findById(req.params.id);
  if (!experience) return res.status(404).json({ success: false, message: 'Not found' });
  experience.photos.push({ url: req.file.path, publicId: req.file.filename, caption: req.body.caption || '' });
  await experience.save();
  res.json({ success: true, photos: experience.photos });
};

exports.deletePhoto = async (req, res) => {
  const experience = await Experience.findById(req.params.id);
  if (!experience) return res.status(404).json({ success: false, message: 'Not found' });
  const photo = experience.photos.id(req.params.photoId);
  if (!photo) return res.status(404).json({ success: false, message: 'Photo not found' });
  if (photo.publicId) await cloudinary.uploader.destroy(photo.publicId);
  experience.photos.pull(req.params.photoId);
  await experience.save();
  res.json({ success: true, message: 'Photo deleted' });
};
