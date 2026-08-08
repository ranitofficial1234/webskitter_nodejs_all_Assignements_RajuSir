const express = require("express");
const router = express.Router();

const reviewController = require("../controllers/reviewController");
const protect = require("../middlewares/authMiddleware");

// note: add review and get product reviews are in productRoutes.js
// because they are nested under /api/products/:productId/reviews
router.put("/:id", protect, reviewController.updateReview);
router.delete("/:id", protect, reviewController.deleteReview);

module.exports = router;
