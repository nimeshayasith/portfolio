const { cloudinary } = require('../config/cloudinary');

const deleteImage = async (publicId) => {
  if (!publicId) return;
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (err) {
    console.error('Cloudinary delete error:', err.message);
  }
};

const getOptimizedUrl = (publicId, options = {}) => {
  const { width = 800 } = options;
  return cloudinary.url(publicId, {
    fetch_format: 'auto',
    quality: 'auto',
    width,
    crop: 'limit',
  });
};

module.exports = { deleteImage, getOptimizedUrl };
