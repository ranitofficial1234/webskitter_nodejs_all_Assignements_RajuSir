const jwt = require("jsonwebtoken");

const authMIddleware = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.redirect("/login");
  }
  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decode;

    next();
  } catch (error) {
    return res.redirect("/login");
  }
};
module.exports = authMIddleware;
