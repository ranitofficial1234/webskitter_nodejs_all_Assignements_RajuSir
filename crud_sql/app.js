require('dotenv').config()
const express=require('express')
const sequelize=require('./app/config/db')

const app=express()
app.use(express.json())

const port=5000

sequelize.authenticate()
  .then(() => {
    console.log(" Database connected");
    app.listen(port, () => console.log(`🚀 Server running on port ${port}`));
  })
app.listen(port,()=>{
    console.log(`app listening on port ${port}`)
})