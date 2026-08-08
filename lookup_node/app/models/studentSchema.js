const mongoose = require("mongoose");
const studentSchema = new mongoose.Schema({
  name: String,
  marks: Number,
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
});

module.exports = mongoose.model("Student", studentSchema);