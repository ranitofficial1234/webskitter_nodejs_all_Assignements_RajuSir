const express = require("express");
const router = express.Router();
const CategoryController = require("../controllers/CategoryController");
const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.get("/", CategoryController.listCategories);
router.post("/", CategoryController.addCategory);
router.put("/:id", CategoryController.editCategory);
router.delete("/:id", CategoryController.deleteCategory);

module.exports = router;
