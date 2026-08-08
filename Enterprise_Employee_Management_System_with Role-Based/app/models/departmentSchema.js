const { DataTypes } = require("sequelize");
const sequelize = require("../config/dbcon");

const Department = sequelize.define(
  "department",
  {
    department_name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },

    description: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = Department;