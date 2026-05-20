const Certification = require('../models/Certification');
const { cloudinary } = require('../config/cloudinary');

exports.getCertifications = async (req, res) => {
  const certifications = await Certification.find().sort({ order: 1, date: -1 });
  res.json({ success: true, certifications });
};

exports.getCertification = async (req, res) => {
  const certification = await Certification.findById(req.params.id);
  if (!certification) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, certification });
};

exports.createCertification = async (req, res) => {
  const certification = await Certification.create(req.body);
  res.status(201).json({ success: true, certification });
};

exports.updateCertification = async (req, res) => {
  const certification = await Certification.findByIdAndUpdate(req.params.id, req.body, {
    new: true, runValidators: true,
  });
  if (!certification) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, certification });
};

exports.deleteCertification = async (req, res) => {
  const certification = await Certification.findById(req.params.id);
  if (!certification) return res.status(404).json({ success: false, message: 'Not found' });
  if (certification.imagePublicId) await cloudinary.uploader.destroy(certification.imagePublicId);
  await certification.deleteOne();
  res.json({ success: true, message: 'Deleted' });
};

exports.uploadImage = async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file' });
  res.json({ success: true, url: req.file.path, publicId: req.file.filename });
};
