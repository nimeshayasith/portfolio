const router = require('express').Router();
const ctrl = require('../controllers/certificationController');
const { protect } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');

router.post('/upload/image', protect, upload.single('image'), ctrl.uploadImage);
router.get('/', ctrl.getCertifications);
router.get('/:id', ctrl.getCertification);
router.post('/', protect, ctrl.createCertification);
router.put('/:id', protect, ctrl.updateCertification);
router.delete('/:id', protect, ctrl.deleteCertification);

module.exports = router;
