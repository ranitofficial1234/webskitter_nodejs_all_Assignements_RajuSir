const authorize = (...roles) => {
  return (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: "not authorized",
        });
      }

      if (!roles.includes(req.user.role)) {
        return res.status(403).json({
          success: false,
          message: `role ${req.user.role} is not allowed to access this`,
        });
      }

      next();
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong in role check",
      });
    }
  };
};

module.exports = authorize;
