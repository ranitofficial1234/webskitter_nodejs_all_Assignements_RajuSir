const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/DashboardController');
const { isLoggedIn } = require('../middlewares/auth');

router.get('/dashboard', isLoggedIn, dashboardController.home);

module.exports = router;
