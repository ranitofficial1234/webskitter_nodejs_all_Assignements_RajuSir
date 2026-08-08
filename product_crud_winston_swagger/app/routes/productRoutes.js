const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/productController');
const { protect, authorize } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.get('/', ProductController.getAll);
router.get('/:id', ProductController.getOne);
router.post('/', protect, authorize('admin'),upload.single('image'), ProductController.create);
router.put('/:id', protect, authorize('admin'),upload.single('image'), ProductController.update);
router.delete('/:id', protect, authorize('admin'),ProductController.remove);

module.exports = router;