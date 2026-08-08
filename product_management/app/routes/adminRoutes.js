const express = require("express");
const router = express.Router();
const AdminController = require("../controllers/adminController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("admin"),
  AdminController.dashboard
);

router.get(
  "/products",
  authMiddleware,
  roleMiddleware("admin"),
  AdminController.getProducts
);

router.post(
  "/products",
  authMiddleware,
  roleMiddleware("admin"),
  upload.single("image"),
  AdminController.createProduct
);

router.get(
  "/products/edit/:id",
  authMiddleware,
  roleMiddleware("admin"),
  AdminController.editPage
);

router.put(
  "/products/:id",
  authMiddleware,
  roleMiddleware("admin"),
  upload.single("image"),
  AdminController.updateProduct
);

router.delete(
  "/products/:id",
  authMiddleware,
  roleMiddleware("admin"),
  AdminController.deleteProduct
);
router.patch(
  "/products/status/:id",
  authMiddleware,
  roleMiddleware("admin"),
  AdminController.toggleStatus
);

module.exports = router;
