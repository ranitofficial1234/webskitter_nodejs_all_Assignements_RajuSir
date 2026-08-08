const mongoose = require("mongoose");
const employeeSchema = new mongoose.Schema({
  name: String,
  salary: Number,
  departmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Department" },
});

module.exports = mongoose.model("Employee", employeeSchema);