const LibraryItem = require('../models/LibraryItem');
const { cloudinary } = require('../config/cloudinary');

/* ── Public ─────────────────────────────────────────────────────────────── */
exports.getLibrary = async (req, res) => {
  const filter = {};
  if (req.query.type)     filter.type     = req.query.type;
  if (req.query.category) filter.category = req.query.category;
  const items = await LibraryItem.find(filter).sort({ order: 1, date: -1 });
  res.json({ success: true, items });
};

exports.getLibraryItem = async (req, res) => {
  const item = await LibraryItem.findById(req.params.id);
  if (!item) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, item });
};

/* ── Admin CRUD ─────────────────────────────────────────────────────────── */
exports.createLibraryItem = async (req, res) => {
  const item = await LibraryItem.create(req.body);
  res.status(201).json({ success: true, item });
};

exports.updateLibraryItem = async (req, res) => {
  const item = await LibraryItem.findByIdAndUpdate(req.params.id, req.body, {
    new: true, runValidators: true,
  });
  if (!item) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, item });
};

exports.deleteLibraryItem = async (req, res) => {
  const item = await LibraryItem.findById(req.params.id);
  if (!item) return res.status(404).json({ success: false, message: 'Not found' });

  // Remove file from Cloudinary (raw resource)
  if (item.filePublicId) {
    await cloudinary.uploader.destroy(item.filePublicId, { resource_type: 'raw' });
  }
  // Remove thumbnail
  if (item.thumbnailPublicId) {
    await cloudinary.uploader.destroy(item.thumbnailPublicId);
  }

  await item.deleteOne();
  res.json({ success: true, message: 'Deleted' });
};

/* ── Upload helpers ─────────────────────────────────────────────────────── */
exports.uploadDocument = async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });
  res.json({
    success: true,
    url:      req.file.path,
    publicId: req.file.filename,
  });
};

exports.uploadThumbnail = async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });
  res.json({
    success: true,
    url:      req.file.path,
    publicId: req.file.filename,
  });
};
