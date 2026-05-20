const Category = require('../models/Category');

exports.getCategories = async (req, res) => {
  const categories = await Category.find().sort({ order: 1, createdAt: 1 });
  res.json({ success: true, categories });
};

exports.getCategory = async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (!category) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, category });
};

exports.createCategory = async (req, res) => {
  const category = await Category.create(req.body);
  res.status(201).json({ success: true, category });
};

exports.updateCategory = async (req, res) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
    new: true, runValidators: true,
  });
  if (!category) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, category });
};

exports.deleteCategory = async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (!category) return res.status(404).json({ success: false, message: 'Not found' });
  await category.deleteOne();
  res.json({ success: true, message: 'Deleted' });
};
