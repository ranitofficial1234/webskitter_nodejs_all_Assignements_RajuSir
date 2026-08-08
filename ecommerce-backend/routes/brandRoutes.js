const express = require("express");
const router = express.Router();

const brandController = require("../controllers/brandController");
const protect = require("../middlewares/authMiddleware");
const authorize = require("../middlewares/roleMiddleware");
const upload = require("../middlewares/upload");

router.post(
  "/",
  protect,
  authorize("admin"),
  upload.single("logo"),
  brandController.createBrand
);
router.get("/", brandController.getAllBrands);
router.get("/:id", brandController.getBrandById);
router.put(
  "/:id",
  protect,
  authorize("admin"),
  upload.single("logo"),
  brandController.updateBrand
);
router.delete("/:id", protect, authorize("admin"), brandController.deleteBrand);
router.put(
  "/restore/:id",
  protect,
  authorize("admin"),
  brandController.restoreBrand
);

module.exports = router;
