require('dotenv').config();
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const connectDB = require("./app/config/db");
const logger = require("./app/config/logger");
const swaggerSpec = require("./app/docs/swagger");
const requestLogger = require("./app/middlewares/requestLogger");
const { notFound, errorHandler } = require("./app/middlewares/errorMiddleware");
const authRoutes = require("./app/routes/authRoutes");
const productRoutes = require("./app/routes/productRoutes");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(requestLogger); 

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

app.use(notFound);
app.use(errorHandler); 

const port =  5000;

connectDB().then(() => {
  app.listen(port, () => {
    logger.info(`App listening on port ${port}`);
  });
});