const SubCategory = require('../models/SubCategory');

exports.getSubCategories = async (req, res) => {
  const filter = {};
  if (req.query.category) filter.category = req.query.category;
  const subCategories = await SubCategory.find(filter)
    .populate('category', 'name slug')
    .sort({ order: 1, createdAt: 1 });
  res.json({ success: true, subCategories });
};

exports.getSubCategory = async (req, res) => {
  const subCategory = await SubCategory.findById(req.params.id).populate('category', 'name slug');
  if (!subCategory) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, subCategory });
};

exports.createSubCategory = async (req, res) => {
  const subCategory = await SubCategory.create(req.body);
  res.status(201).json({ success: true, subCategory });
};

exports.updateSubCategory = async (req, res) => {
  const subCategory = await SubCategory.findByIdAndUpdate(req.params.id, req.body, {
    new: true, runValidators: true,
  });
  if (!subCategory) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, subCategory });
};

exports.deleteSubCategory = async (req, res) => {
  const subCategory = await SubCategory.findById(req.params.id);
  if (!subCategory) return res.status(404).json({ success: false, message: 'Not found' });
  await subCategory.deleteOne();
  res.json({ success: true, message: 'Deleted' });
};
