const jwt = require("jsonwebtoken");
const User = require("../models/userSchema");

class AuthMiddleware {
  // Step 1-4 of validation: JWT valid? User exists? Secret key valid? User active?
  authenticate = async (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      const secretKeyHeader = req.headers["x-secret-key"];

      // 1. Check Authorization header format
      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized Access",
        });
      }

      const token = authHeader.split(" ")[1];

      // 2. Verify JWT token
      let decoded;
      try {
        decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
      } catch (err) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized Access",
        });
      }

      // 3. Check user exists
      const user = await User.findById(decoded.id);
      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized Access",
        });
      }

      // 4. Check secret key matches the one stored for this user
      if (!secretKeyHeader || secretKeyHeader !== user.secretKey) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized Access",
        });
      }

      // 5. Check user is active
      if (!user.isActive) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized Access",
        });
      }

      // All checks passed, attach user to request
      req.user = user;
      next();
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized Access",
      });
    }
  };

  // Role-based access control
  // Usage: authorize("admin"), authorize("admin", "writer")
  authorize = (...allowedRoles) => {
    return (req, res, next) => {
      if (!allowedRoles.includes(req.user.role)) {
        return res.status(403).json({
          success: false,
          message: "Forbidden: You do not have permission to perform this action",
        });
      }
      next();
    };
  };
}

module.exports = new AuthMiddleware();