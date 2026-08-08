const mongoose = require("mongoose");

const assignmentHistorySchema = new mongoose.Schema(
  {
    task: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task",
    },

    assignedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    previousAssignee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    newAssignee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    previousStatus: String,
    newStatus: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("AssignementHistory", assignmentHistorySchema);
