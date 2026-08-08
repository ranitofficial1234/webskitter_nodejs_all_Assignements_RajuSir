require('dotenv').config()
const express=require('express')
const dbCon=require('./app/config/databse')
const productRoutes=require('./app/routes/productRoutes')

const app=express()
app.use(express.json())
dbCon()
app.use('/api/v1',productRoutes)




const port=6000
app.listen(port,()=>{
    console.log(`app listning on port ${port}`)
})

