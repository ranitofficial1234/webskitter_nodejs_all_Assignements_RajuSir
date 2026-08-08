const express = require("express");
const router = express.Router();

const productController = require("../controllers/productController");
const reviewController = require("../controllers/reviewController");
const protect = require("../middlewares/authMiddleware");
const authorize = require("../middlewares/roleMiddleware");
const upload = require("../middlewares/upload");

router.post(
  "/",
  protect,
  authorize("admin"),
  upload.array("images", 5),
  productController.createProduct
);
router.get("/", productController.getAllProducts);
router.get("/:id", productController.getProductById);
router.put(
  "/:id",
  protect,
  authorize("admin"),
  upload.array("images", 5),
  productController.updateProduct
);
router.delete(
  "/:id",
  protect,
  authorize("admin"),
  productController.deleteProduct
);
router.put(
  "/restore/:id",
  protect,
  authorize("admin"),
  productController.restoreProduct
);
router.delete(
  "/:id/image",
  protect,
  authorize("admin"),
  productController.deleteProductImage
);

// reviews nested under product
router.post("/:productId/reviews", protect, reviewController.addReview);
router.get("/:productId/reviews", reviewController.getProductReviews);

module.exports = router;
