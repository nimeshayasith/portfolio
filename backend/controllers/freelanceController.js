const Freelance = require('../models/Freelance');
const { cloudinary } = require('../config/cloudinary');

// GET all freelance projects
exports.getAll = async (req, res) => {
  const { projectType, featured, page = 1, limit = 20 } = req.query;
  const filter = { status: 'active' };
  if (projectType) filter.projectType = projectType;
  if (featured)    filter.featured    = featured === 'true';

  const total = await Freelance.countDocuments(filter);
  const items = await Freelance.find(filter)
    .sort({ order: 1, createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));

  res.json({ success: true, total, page: Number(page), freelance: items });
};

// GET one
exports.getOne = async (req, res) => {
  const item = await Freelance.findById(req.params.id);
  if (!item) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, freelance: item });
};

// POST create
exports.create = async (req, res) => {
  const item = await Freelance.create(req.body);
  res.status(201).json({ success: true, freelance: item });
};

// PUT update
exports.update = async (req, res) => {
  const item = await Freelance.findByIdAndUpdate(req.params.id, req.body, {
    new: true, runValidators: true,
  });
  if (!item) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, freelance: item });
};

// DELETE
exports.remove = async (req, res) => {
  const item = await Freelance.findById(req.params.id);
  if (!item) return res.status(404).json({ success: false, message: 'Not found' });
  if (item.imagePublicId) await cloudinary.uploader.destroy(item.imagePublicId);
  await item.deleteOne();
  res.json({ success: true, message: 'Deleted' });
};

// POST upload cover image
exports.uploadImage = async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });
  res.json({ success: true, url: req.file.path, publicId: req.file.filename });
};

// POST add screenshot
exports.addScreenshot = async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file' });
  const item = await Freelance.findById(req.params.id);
  if (!item) return res.status(404).json({ success: false, message: 'Not found' });
  item.screenshots.push({ url: req.file.path, publicId: req.file.filename, caption: req.body.caption || '' });
  await item.save();
  res.json({ success: true, screenshots: item.screenshots });
};

// DELETE screenshot
exports.deleteScreenshot = async (req, res) => {
  const item = await Freelance.findById(req.params.id);
  if (!item) return res.status(404).json({ success: false, message: 'Not found' });
  const shot = item.screenshots.id(req.params.screenshotId);
  if (!shot) return res.status(404).json({ success: false, message: 'Screenshot not found' });
  if (shot.publicId) await cloudinary.uploader.destroy(shot.publicId);
  item.screenshots.pull(req.params.screenshotId);
  await item.save();
  res.json({ success: true, message: 'Screenshot deleted' });
};
