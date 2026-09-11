const Project = require('../models/Project');
const { cloudinary } = require('../config/cloudinary');

const normalizeProjectPayload = (payload = {}) => {
  const normalized = { ...payload };

  if (normalized.subCategory === '') {
    normalized.subCategory = null;
  }

  return normalized;
};

exports.getProjects = async (req, res) => {
  const { category, subCategory, featured, page = 1, limit = 12 } = req.query;
  const filter = { status: 'active' };
  if (category) filter.category = category;
  if (subCategory) filter.subCategory = subCategory;
  if (featured) filter.featured = featured === 'true';

  const total = await Project.countDocuments(filter);
  const projects = await Project.find(filter)
    .populate('category', 'name slug')
    .populate('subCategory', 'name slug')
    .sort({ order: 1, createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));

  res.json({ success: true, total, page: Number(page), projects });
};

exports.getProject = async (req, res) => {
  const project = await Project.findById(req.params.id)
    .populate('category subCategory');
  if (!project) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, project });
};

exports.createProject = async (req, res) => {
  const project = await Project.create(normalizeProjectPayload(req.body));
  res.status(201).json({ success: true, project });
};

exports.updateProject = async (req, res) => {
  const project = await Project.findByIdAndUpdate(req.params.id, normalizeProjectPayload(req.body), {
    new: true, runValidators: true,
  });
  if (!project) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, project });
};

exports.deleteProject = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ success: false, message: 'Not found' });
  if (project.imagePublicId) await cloudinary.uploader.destroy(project.imagePublicId);
  await project.deleteOne();
  res.json({ success: true, message: 'Deleted' });
};

exports.uploadImage = async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file' });
  res.json({ success: true, url: req.file.path, publicId: req.file.filename });
};

exports.addScreenshot = async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file' });
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ success: false, message: 'Not found' });
  project.screenshots.push({ url: req.file.path, publicId: req.file.filename, caption: req.body.caption || '' });
  await project.save();
  res.json({ success: true, screenshots: project.screenshots });
};

exports.deleteScreenshot = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ success: false, message: 'Not found' });
  const screenshot = project.screenshots.id(req.params.screenshotId);
  if (!screenshot) return res.status(404).json({ success: false, message: 'Screenshot not found' });
  if (screenshot.publicId) await cloudinary.uploader.destroy(screenshot.publicId);
  project.screenshots.pull(req.params.screenshotId);
  await project.save();
  res.json({ success: true, message: 'Screenshot deleted' });
};

exports.uploadReadme = async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ success: false, message: 'Not found' });

  // If there's an existing readme, delete it from Cloudinary first
  if (project.readme?.publicId) {
    await cloudinary.uploader.destroy(project.readme.publicId, { resource_type: 'raw' }).catch(() => {});
  }

  project.readme = {
    url: req.file.path,
    publicId: req.file.filename,
    filename: req.file.originalname,
  };
  await project.save();
  res.json({ success: true, readme: project.readme });
};

exports.deleteReadme = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ success: false, message: 'Not found' });
  if (project.readme?.publicId) {
    await cloudinary.uploader.destroy(project.readme.publicId, { resource_type: 'raw' }).catch(() => {});
  }
  project.readme = undefined;
  await project.save();
  res.json({ success: true, message: 'README deleted' });
};
