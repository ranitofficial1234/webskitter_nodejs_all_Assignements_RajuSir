
const mongoose = require("mongoose");

const reminderSchema = new mongoose.Schema(
  {
    task: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task",
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    remindAt: {
      type: Date,
      required: [true, "Reminder time is required"],
    },
    repeatType: {
      type: String,
      enum: ["none", "daily", "weekly"],
      default: "none",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Reminder", reminderSchema);
