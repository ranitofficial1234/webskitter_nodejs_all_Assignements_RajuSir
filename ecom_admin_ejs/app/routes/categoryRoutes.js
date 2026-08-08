const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/CategoryController');
const { isLoggedIn } = require('../middlewares/auth');

router.get('/categories', isLoggedIn, categoryController.list);
router.get('/categories/add', isLoggedIn, categoryController.showAddForm);
router.post('/categories/add', isLoggedIn, categoryController.create);
router.get('/categories/edit/:id', isLoggedIn, categoryController.showEditForm);
router.post('/categories/edit/:id', isLoggedIn, categoryController.update);
router.get('/categories/delete/:id', isLoggedIn, categoryController.delete);

module.exports = router;
