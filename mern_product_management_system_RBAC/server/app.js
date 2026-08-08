require('dotenv').config()
const express=require('express')
const dbCon=require('./app/config/db')
const authRoutes=require('./app/routes/authRoutes')

const app=express()
dbCon()
app.use(express.json())
app.use('/api/auth',authRoutes)

const port=5000
app.listen(port,()=>{
    console.log(`app listning on port ${port}`)
})