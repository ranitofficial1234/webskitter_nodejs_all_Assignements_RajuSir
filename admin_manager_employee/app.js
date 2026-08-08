const express=require('express')
require('dotenv').config()
const DBcon=require('./app/config/db')

const app=express()
DBcon()

const port=4000

app.listen(port,()=>{
console.log(`Server has been stated at ${port}`)
})