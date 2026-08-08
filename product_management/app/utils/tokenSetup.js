const jwt = require("jsonwebtoken");

const genrateToken = async (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role,
      name: user.name,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};
module.exports = genrateToken;
