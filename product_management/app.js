require('dotenv').config()
const express =require('express')
const dbcon=require('./app/config/db')
const path = require("path");
const cookieParser = require("cookie-parser");


const app = express()
dbcon()

app.set("view engine", "ejs")
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use(require('./app/routes/authRoutes'))
app.use('/admin',require('./app/routes/adminRoutes'))
app.use(require('./app/routes/productRoutes'))

const port = 5000

app.listen(port,()=>{
console.log(`server running on ${port}`)
})