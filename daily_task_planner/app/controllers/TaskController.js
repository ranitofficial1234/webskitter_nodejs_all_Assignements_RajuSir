const Task = require("../models/Task");

class TaskController {
  async addTask(req, res) {
    try {
      const { title, description, priority, dueDate, category, labels } =
        req.body;

      if (!title || !dueDate) {
        return res.status(400).json({
          success: false,
          message: "Title and due date are required",
        });
      }

      const task = await Task.create({
        title,
        description,
        priority,
        dueDate,
        category: category || null,
        labels: labels || [],
        user: req.user._id,
      });

      return res.status(201).json({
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

  async editTask(req, res) {
    try {
      const task = await Task.findOne({
        _id: req.params.id,
        user: req.user._id,
      });

      if (!task) {
        return res.status(404).json({
          success: false,
          message: "Task not found",
        });
      }

      const {
        title,
        description,
        priority,
        dueDate,
        category,
        labels,
        status,
      } = req.body;

      if (title !== undefined) task.title = title;
      if (description !== undefined) task.description = description;
      if (priority !== undefined) task.priority = priority;
      if (dueDate !== undefined) task.dueDate = dueDate;
      if (category !== undefined) task.category = category;
      if (labels !== undefined) task.labels = labels;
      if (status !== undefined) task.status = status;

      const updatedTask = await task.save();

      return res.status(200).json({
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
      const task = await Task.findOneAndDelete({
        _id: req.params.id,
        user: req.user._id,
      });

      if (!task) {
        return res.status(404).json({
          success: false,
          message: "Task not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Task deleted",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async markCompleted(req, res) {
    try {
      const task = await Task.findOne({
        _id: req.params.id,
        user: req.user._id,
      });

      if (!task) {
        return res.status(404).json({
          success: false,
          message: "Task not found",
        });
      }

      task.status = "Completed";
      task.completedAt = new Date();

      await task.save();

      return res.status(200).json({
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

  async listTasks(req, res) {
    try {
      const { status, category, label, due } = req.query;

      const filter = {
        user: req.user._id,
      };

      if (status) filter.status = status;
      if (category) filter.category = category;
      if (label) filter.labels = label;

      if (due) {
        const now = new Date();
        const startOfToday = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate()
        );

        if (due === "today") {
          const endOfToday = new Date(startOfToday);
          endOfToday.setDate(endOfToday.getDate() + 1);

          filter.dueDate = {
            $gte: startOfToday,
            $lt: endOfToday,
          };
        } else if (due === "tomorrow") {
          const startOfTomorrow = new Date(startOfToday);
          startOfTomorrow.setDate(startOfTomorrow.getDate() + 1);

          const endOfTomorrow = new Date(startOfTomorrow);
          endOfTomorrow.setDate(endOfTomorrow.getDate() + 1);

          filter.dueDate = {
            $gte: startOfTomorrow,
            $lt: endOfTomorrow,
          };
        } else if (due === "week") {
          const endOfWeek = new Date(startOfToday);
          endOfWeek.setDate(endOfWeek.getDate() + 7);

          filter.dueDate = {
            $gte: startOfToday,
            $lt: endOfWeek,
          };
        }
      }

      const tasks = await Task.find(filter)
        .populate("category", "name")
        .populate("labels", "name")
        .sort({ order: 1, dueDate: 1 });

      return res.status(200).json({
        success: true,
        count: tasks.length,
        tasks,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async reorderTasks(req, res) {
    try {
      const { taskOrders } = req.body;

      if (!Array.isArray(taskOrders)) {
        return res.status(400).json({
          success: false,
          message: "taskOrders must be an array of { id, order }",
        });
      }

      for (const item of taskOrders) {
        await Task.findOneAndUpdate(
          {
            _id: item.id,
            user: req.user._id,
          },
          {
            order: item.order,
          }
        );
      }

      return res.status(200).json({
        success: true,
        message: "Tasks reordered",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new TaskController();