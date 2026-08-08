const Reminder = require("../models/Reminder");
const Task = require("../models/Task");

class ReminderController {
  async setReminder(req, res) {
    try {
      const { taskId, remindAt, repeatType } = req.body;

      if (!taskId || !remindAt) {
        return res.status(400).json({
          success: false,
          message: "taskId and remindAt are required",
        });
      }

      const task = await Task.findOne({
        _id: taskId,
        user: req.user._id,
      });

      if (!task) {
        return res.status(404).json({
          success: false,
          message: "Task not found",
        });
      }

      const reminder = await Reminder.create({
        task: taskId,
        user: req.user._id,
        remindAt,
        repeatType: repeatType || "none",
      });

      return res.status(201).json({
        success: true,
        reminder,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async editReminder(req, res) {
    try {
      const reminder = await Reminder.findOne({
        _id: req.params.id,
        user: req.user._id,
      });

      if (!reminder) {
        return res.status(404).json({
          success: false,
          message: "Reminder not found",
        });
      }

      const { remindAt, repeatType, isActive } = req.body;

      if (remindAt !== undefined) reminder.remindAt = remindAt;
      if (repeatType !== undefined) reminder.repeatType = repeatType;
      if (isActive !== undefined) reminder.isActive = isActive;

      const updatedReminder = await reminder.save();

      return res.status(200).json({
        success: true,
        reminder: updatedReminder,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteReminder(req, res) {
    try {
      const reminder = await Reminder.findOneAndDelete({
        _id: req.params.id,
        user: req.user._id,
      });

      if (!reminder) {
        return res.status(404).json({
          success: false,
          message: "Reminder not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Reminder deleted",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async listRemindersForTask(req, res) {
    try {
      const reminders = await Reminder.find({
        task: req.params.taskId,
        user: req.user._id,
      });

      return res.status(200).json({
        success: true,
        count: reminders.length,
        reminders,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new ReminderController();