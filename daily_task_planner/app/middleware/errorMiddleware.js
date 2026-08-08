// // middleware/errorMiddleware.js
// // Any error passed via next(error) anywhere in the app ends up here.
// // This keeps error responses consistent across the whole API.

// const notFound = (req, res, next) => {
//   const error = new Error(`Route not found - ${req.originalUrl}`);
//   res.status(404);
//   next(error);
// };

// // eslint-disable-next-line no-unused-vars
// const errorHandler = (err, req, res, next) => {
//   // Sometimes an error comes in with status 200 by mistake - fix that
//   const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

//   res.status(statusCode).json({
//     success: false,
//     message: err.message,
//     stack: process.env.NODE_ENV === "production" ? undefined : err.stack,
//   });
// };

// module.exports = { notFound, errorHandler };
