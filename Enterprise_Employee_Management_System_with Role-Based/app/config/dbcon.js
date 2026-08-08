const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("enterprise_employee_management", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

module.exports = sequelize;