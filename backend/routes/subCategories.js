const router = require('express').Router();
const ctrl = require('../controllers/subCategoryController');
const { protect } = require('../middleware/auth');

router.get('/', ctrl.getSubCategories);
router.get('/:id', ctrl.getSubCategory);
router.post('/', protect, ctrl.createSubCategory);
router.put('/:id', protect, ctrl.updateSubCategory);
router.delete('/:id', protect, ctrl.deleteSubCategory);

module.exports = router;
