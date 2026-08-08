const roleMiddleware = (...roles) => {
    return (req, res, next) => {
      if (!roles.includes(req.user.role)) {
        return res.send("Access Denied");
      }
  
      next();
    };
  };
  
  module.exports = roleMiddleware;