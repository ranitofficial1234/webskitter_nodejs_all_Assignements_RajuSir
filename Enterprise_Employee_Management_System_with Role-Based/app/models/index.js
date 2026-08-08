const sequelize = require("../config/dbcon");
const department = require("./departmentSchema");
const employee=require('./employeeSchema')
const user=require('./userSchema')

sequelize.sync({ alter: true })
  .then(() => console.log("✅ Database synced"))
  .catch(err => console.error("❌ Error syncing DB:", err));

module.exports = { department,employee,user };