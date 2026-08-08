const crypto = require("crypto");

const generateSecretKey = (length = 10) => {
  return crypto
    .randomBytes(length)
    .toString("hex")
    .toUpperCase()
    .slice(0, length);
};

module.exports = generateSecretKey;