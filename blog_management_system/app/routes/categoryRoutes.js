const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/categoryController");
const authMiddleware = require("../middlewares/authMiddleware");

router.post(
  "/",
  authMiddleware.authenticate,
  authMiddleware.authorize("admin", "writer"),
  categoryController.createCategory
);

router.get("/", authMiddleware.authenticate, categoryController.getAllCategories);

module.exports = router;