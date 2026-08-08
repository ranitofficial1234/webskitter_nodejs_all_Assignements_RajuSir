const Task = require("../models/Task");
const sendEmail = require("../utils/sendEmail");

class ReportController {
  async getTaskSummary(req, res) {
    try {
      const period = req.query.period === "week" ? "week" : "day";
      const { start, end } = this._getDateRange(period);

      const tasks = await Task.find({
        user: req.user._id,
        dueDate: {
          $gte: start,
          $lt: end,
        },
      });

      const total = tasks.length;
      const completed = tasks.filter(
        (task) => task.status === "Completed"
      ).length;
      const pending = total - completed;

      return res.status(200).json({
        success: true,
        period,
        summary: {
          total,
          completed,
          pending,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getTaskStatistics(req, res) {
    try {
      const allTasks = await Task.find({
        user: req.user._id,
      });

      const completedTasks = allTasks.filter(
        (task) => task.status === "Completed"
      );

      const completionRate =
        allTasks.length === 0
          ? 0
          : (completedTasks.length / allTasks.length) * 100;

      let averageCompletionHours = 0;

      if (completedTasks.length > 0) {
        const totalHours = completedTasks.reduce((sum, task) => {
          const created = new Date(task.createdAt);
          const completed = new Date(task.completedAt || task.updatedAt);

          return sum + (completed - created) / (1000 * 60 * 60);
        }, 0);

        averageCompletionHours = totalHours / completedTasks.length;
      }

      return res.status(200).json({
        success: true,
        stats: {
          totalTasks: allTasks.length,
          completedTasks: completedTasks.length,
          completionRatePercent: Math.round(completionRate * 100) / 100,
          averageCompletionHours:
            Math.round(averageCompletionHours * 100) / 100,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async sendSummaryEmail(req, res) {
    try {
      const now = new Date();
      const in7Days = new Date(now);
      in7Days.setDate(in7Days.getDate() + 7);

      const overdueTasks = await Task.find({
        user: req.user._id,
        status: "Pending",
        dueDate: {
          $lt: now,
        },
      });

      const upcomingTasks = await Task.find({
        user: req.user._id,
        status: "Pending",
        dueDate: {
          $gte: now,
          $lt: in7Days,
        },
      });

      const completedTasks = await Task.find({
        user: req.user._id,
        status: "Completed",
      })
        .sort({ completedAt: -1 })
        .limit(10);

      const listToHtml = (tasks) => {
        if (tasks.length === 0) {
          return "<p>None 🎉</p>";
        }

        return `<ul>${tasks
          .map(
            (task) =>
              `<li>${task.title} (due ${new Date(
                task.dueDate
              ).toLocaleString()})</li>`
          )
          .join("")}</ul>`;
      };

      const html = `
        <h2>Your Task Summary</h2>

        <h3>Overdue Tasks</h3>
        ${listToHtml(overdueTasks)}

        <h3>Upcoming Tasks (Next 7 Days)</h3>
        ${listToHtml(upcomingTasks)}

        <h3>Recently Completed Tasks</h3>
        ${listToHtml(completedTasks)}
      `;

      await sendEmail({
        to: req.user.email,
        subject: "Your Daily Task Planner Summary",
        html,
      });

      return res.status(200).json({
        success: true,
        message: "Summary email sent",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  _getDateRange(period) {
    const now = new Date();

    const start = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    );

    const end = new Date(start);

    end.setDate(end.getDate() + (period === "week" ? 7 : 1));

    return {
      start,
      end,
    };
  }
}

module.exports = new ReportController();