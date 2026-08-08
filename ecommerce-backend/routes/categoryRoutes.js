const express = require("express");
const router = express.Router();

const categoryController = require("../controllers/categoryController");
const protect = require("../middlewares/authMiddleware");
const authorize = require("../middlewares/roleMiddleware");
const upload = require("../middlewares/upload");

router.post(
  "/",
  protect,
  authorize("admin"),
  upload.single("image"),
  categoryController.createCategory
);
router.get("/", categoryController.getAllCategories);
router.get("/:id", categoryController.getCategoryById);
router.put(
  "/:id",
  protect,
  authorize("admin"),
  upload.single("image"),
  categoryController.updateCategory
);
router.delete("/:id", protect, authorize("admin"), categoryController.deleteCategory);
router.put(
  "/restore/:id",
  protect,
  authorize("admin"),
  categoryController.restoreCategory
);

module.exports = router;
