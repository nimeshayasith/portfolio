const router = require('express').Router();
const ctrl   = require('../controllers/freelanceController');
const { protect } = require('../middleware/auth');
const { upload }  = require('../config/cloudinary');

// Image uploads
router.post('/upload/image', protect, upload.single('image'), ctrl.uploadImage);

// CRUD
router.get('/',    ctrl.getAll);
router.get('/:id', ctrl.getOne);
router.post('/',   protect, ctrl.create);
router.put('/:id', protect, ctrl.update);
router.delete('/:id', protect, ctrl.remove);

// Screenshots
router.post('/:id/screenshots',                protect, upload.single('image'), ctrl.addScreenshot);
router.delete('/:id/screenshots/:screenshotId', protect, ctrl.deleteScreenshot);

module.exports = router;
