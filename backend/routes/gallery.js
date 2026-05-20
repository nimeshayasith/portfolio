const router = require('express').Router();
const ctrl = require('../controllers/galleryController');
const { protect } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');

router.post('/upload/image', protect, upload.single('image'), ctrl.uploadImage);
router.get('/', ctrl.getGallery);
router.get('/:id', ctrl.getGalleryItem);
router.post('/', protect, ctrl.createGalleryItem);
router.put('/:id', protect, ctrl.updateGalleryItem);
router.delete('/:id', protect, ctrl.deleteGalleryItem);

module.exports = router;
