const router = require('express').Router();
const ctrl = require('../controllers/experienceController');
const { protect } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');

router.get('/', ctrl.getExperiences);
router.get('/:id', ctrl.getExperience);
router.post('/', protect, ctrl.createExperience);
router.put('/:id', protect, ctrl.updateExperience);
router.delete('/:id', protect, ctrl.deleteExperience);
router.post('/:id/photos', protect, upload.single('image'), ctrl.addPhoto);
router.delete('/:id/photos/:photoId', protect, ctrl.deletePhoto);

module.exports = router;
