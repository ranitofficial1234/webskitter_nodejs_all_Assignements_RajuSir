const jwt = require("jsonwebtoken");

// this function will make access token
const generateAccessToken = (userId, role) => {
  const token = jwt.sign({ id: userId, role: role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_ACCESS_EXPIRE || "15m",
  });
  return token;
};

// this function will make refresh token
const generateRefreshToken = (userId) => {
  const token = jwt.sign({ id: userId }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRE || "7d",
  });
  return token;
};

module.exports = { generateAccessToken, generateRefreshToken };
