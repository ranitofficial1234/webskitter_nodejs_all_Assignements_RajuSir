const express = require("express");
const router = express.Router();
const TaskController = require("../controllers/TaskController");
const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.get("/", TaskController.listTasks);
router.post("/", TaskController.addTask);
router.patch("/reorder", TaskController.reorderTasks);
router.put("/:id", TaskController.editTask);
router.delete("/:id", TaskController.deleteTask);
router.patch("/:id/complete", TaskController.markCompleted);

module.exports = router;
