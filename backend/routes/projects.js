const router = require('express').Router();
const ctrl = require('../controllers/projectController');
const { protect } = require('../middleware/auth');
const { upload, uploadMarkdown } = require('../config/cloudinary');

router.post('/upload/image', protect, upload.single('image'), ctrl.uploadImage);
router.get('/', ctrl.getProjects);
router.get('/:id', ctrl.getProject);
router.post('/', protect, ctrl.createProject);
router.put('/:id', protect, ctrl.updateProject);
router.delete('/:id', protect, ctrl.deleteProject);
router.post('/:id/screenshots', protect, upload.single('image'), ctrl.addScreenshot);
router.delete('/:id/screenshots/:screenshotId', protect, ctrl.deleteScreenshot);
router.post('/:id/readme', protect, uploadMarkdown.single('readme'), ctrl.uploadReadme);
router.delete('/:id/readme', protect, ctrl.deleteReadme);

module.exports = router;
