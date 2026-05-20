const router = require('express').Router();
const ctrl = require('../controllers/categoryController');
const { protect } = require('../middleware/auth');

router.get('/', ctrl.getCategories);
router.get('/:id', ctrl.getCategory);
router.post('/', protect, ctrl.createCategory);
router.put('/:id', protect, ctrl.updateCategory);
router.delete('/:id', protect, ctrl.deleteCategory);

module.exports = router;
