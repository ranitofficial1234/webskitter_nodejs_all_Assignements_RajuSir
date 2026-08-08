const express = require("express");
const router = express.Router();
const ReminderController = require("../controllers/ReminderController");
const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.post("/", ReminderController.setReminder);
router.put("/:id", ReminderController.editReminder);
router.delete("/:id", ReminderController.deleteReminder);
router.get("/task/:taskId", ReminderController.listRemindersForTask);

module.exports = router;
