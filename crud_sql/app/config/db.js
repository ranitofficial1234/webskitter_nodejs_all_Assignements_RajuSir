const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("crud_sql", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

module.exports = sequelize;