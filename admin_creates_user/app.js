require ('dotenv').config()
const express=require("express")
const dbCon=require('./app/config/db')

const app=express()
const port=5000
dbCon()

app.use(express.json())

app.listen(port,()=>{
console.log(`app listning on port ${port}`)
})