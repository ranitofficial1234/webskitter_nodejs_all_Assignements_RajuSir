const expressWinston = require("express-winston");
const logger = require("../config/logger");

const requestLogger = expressWinston.logger({
  winstonInstance: logger,
  meta: true,
  msg: "HTTP {{req.method}} {{req.url}} -> {{res.statusCode}} ({{res.responseTime}}ms)",
  expressFormat: false,
  colorize: false,
  ignoreRoute: (req) => req.url.startsWith("/api-docs"),
});

module.exports = requestLogger;
