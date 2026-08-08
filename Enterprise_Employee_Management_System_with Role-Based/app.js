require("dotenv").config();
const express = require("express");
const sequelize = require("./app/config/dbcon");

const app = express();
app.use(express.json());

const port = 3000
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
  })