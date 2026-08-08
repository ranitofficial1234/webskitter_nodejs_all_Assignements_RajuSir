const { DataTypes } = require("sequelize");
const sequelize = require("../config/dbcon");

const Employee = sequelize.define(
  "employee",
  {
    department_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    employee_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    designation: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    salary: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },

    joining_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = Employee;