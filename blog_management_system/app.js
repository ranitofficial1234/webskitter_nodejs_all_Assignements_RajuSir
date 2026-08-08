require ('dotenv').config()
const express =require('express')
const dbCon=require('./app/config/db')
const authRoutes=require('./app/routes/authRoutes')
const categoryRoutes=require('./app/routes/categoryRoutes')

const app = express()
app.use(express.json())
const port=6000
dbCon()
app.use("/api/auth",authRoutes)
app.use("/api/category",categoryRoutes)

app.listen(port, () => {
    console.log(`server running on port ${port}`)
  })
