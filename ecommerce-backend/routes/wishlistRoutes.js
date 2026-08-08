const express = require("express");
const router = express.Router();

const wishlistController = require("../controllers/wishlistController");
const protect = require("../middlewares/authMiddleware");

router.post("/", protect, wishlistController.addToWishlist);
router.get("/", protect, wishlistController.getWishlist);
router.delete("/:productId", protect, wishlistController.removeFromWishlist);
router.post(
  "/move-to-cart/:productId",
  protect,
  wishlistController.moveToCart
);

module.exports = router;
