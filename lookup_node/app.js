require('dotenv').config()
const express = require('express')
const dbCon=require('./app/config/db')

const app = express()
const port = 3000
dbCon()


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})