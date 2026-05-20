const GalleryItem = require('../models/GalleryItem');
const { cloudinary } = require('../config/cloudinary');

exports.getGallery = async (req, res) => {
  const filter = {};
  if (req.query.category) filter.category = req.query.category;
  const items = await GalleryItem.find(filter).sort({ order: 1, date: -1 });
  res.json({ success: true, items });
};

exports.getGalleryItem = async (req, res) => {
  const item = await GalleryItem.findById(req.params.id);
  if (!item) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, item });
};

exports.createGalleryItem = async (req, res) => {
  const item = await GalleryItem.create(req.body);
  res.status(201).json({ success: true, item });
};

exports.updateGalleryItem = async (req, res) => {
  const item = await GalleryItem.findByIdAndUpdate(req.params.id, req.body, {
    new: true, runValidators: true,
  });
  if (!item) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, item });
};

exports.deleteGalleryItem = async (req, res) => {
  const item = await GalleryItem.findById(req.params.id);
  if (!item) return res.status(404).json({ success: false, message: 'Not found' });
  if (item.imagePublicId) await cloudinary.uploader.destroy(item.imagePublicId);
  await item.deleteOne();
  res.json({ success: true, message: 'Deleted' });
};

exports.uploadImage = async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file' });
  res.json({ success: true, url: req.file.path, publicId: req.file.filename });
};
