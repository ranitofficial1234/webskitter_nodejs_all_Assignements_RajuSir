require('dotenv').config();
const express = require('express');
const connectDB = require('./app/config/db');
const session = require('express-session');
const path = require('path');
const authRoutes = require('./app/routes/authRoutes');
const categoryRoutes = require('./app/routes/categoryRoutes');
const dashboardRoutes = require('./app/routes/dashboardRoutes');


const app = express();
connectDB();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, "app",'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "app",'public')));

app.use(
    session({
      secret: process.env.SESSION_SECRET || 'mysecretkey',
      resave: false,
      saveUninitialized: false
    })
  );

  app.use((req, res, next) => {
    res.locals.currentUser = req.session.user || null;
    next();
  });
  
  app.get('/', (req, res) => res.redirect('/login'));

app.use(authRoutes);
app.use(categoryRoutes);
app.use(dashboardRoutes);



const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});