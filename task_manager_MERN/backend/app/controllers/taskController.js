const Task = require("../models/taskSchema");
const AssignementHistory = require("../models/assignementHistory");

class TaskController {
  async createTask(req, res) {
    try {
      const task = await Task.create({
        ...req.body,
        assignedBy: req.user._id,
      });

      res.status(201).json({
        success: true,
        task,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getTask(req, res) {
    try {
      const filter = {};

      if (req.query.status) filter.status = req.query.status;
      if (req.query.priority) filter.priority = req.query.priority;
      if (req.query.search) {
        filter.title = { $regex: req.query.search, $options: "i" };
      }

      const tasks = await Task.find(filter)
        .populate("assignedTo")
        .populate("assignedBy");

      res.status(200).json({
        success: true,
        tasks,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async updateTask(req, res) {
    try {
      const oldTask = await Task.findById(req.params.id);
      if (!oldTask) {
        return res
          .status(404)
          .json({ success: false, message: "Task not found" });
      }

      const updatedTask = await Task.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

      await AssignementHistory.create({
        task: updatedTask._id,
        assignedBy: req.user._id,
        previousAssignee: oldTask.assignedTo,
        newAssignee: updatedTask.assignedTo,
        previousStatus: oldTask.status,
        newStatus: updatedTask.status,
      });

      res.status(200).json({
        success: true,
        task: updatedTask,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteTask(req, res) {
    try {
      const task = await Task.findById(req.params.id);
      if (!task) {
        return res
          .status(404)
          .json({ success: false, message: "Task not found" });
      }

      await Task.findByIdAndDelete(req.params.id);

      res.status(200).json({
        success: true,
        message: "Task Deleted",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async uploadAttachment(req, res) {
    try {
      const task = await Task.findById(req.params.id);
      if (!task) {
        return res
          .status(404)
          .json({ success: false, message: "Task not found" });
      }

      if (
        req.user.role === "employee" &&
        task.assignedTo.toString() !== req.user._id.toString()
      ) {
        return res
          .status(403)
          .json({ success: false, message: "Access denied" });
      }

      if (!req.file) {
        return res
          .status(400)
          .json({ success: false, message: "No file uploaded" });
      }

      task.attachments.push(req.file.path);
      await task.save();

      res.status(200).json({
        success: true,
        message: "Attachment uploaded",
        attachments: task.attachments,
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = new TaskController();
