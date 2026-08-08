require ('dotenv').config()
const cors=require('cors')
const express = require('express')
const cookieParser = require('cookie-parser')
const compression = require('compression')
const dbcon=require('./app/config/db')
const authRoutes=require('./app/routes/authRoutes')
const userRoutes=require('./app/routes/userRoutes')
const taskRoutes=require('./app/routes/taskRoutes')


const app = express()
app.use (cors({
  origin: 'http://localhost:3000',  
  credentials: true
}))
app.use(express.json())
app.use(cookieParser())
app.use(compression())
dbcon()
const port = 5000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.use("/api/auth",authRoutes)
app.use("/api/users",userRoutes)
app.use("/api/task",taskRoutes)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
