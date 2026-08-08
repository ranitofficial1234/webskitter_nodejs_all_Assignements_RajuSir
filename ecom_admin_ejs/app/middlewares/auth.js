
function isLoggedIn(req, res, next) {
    if (!req.session.user) {
      return res.redirect('/login');
    }
    next();
  }
  
  function isSuperAdmin(req, res, next) {
    if (!req.session.user || req.session.user.roleName !== 'Super Admin') {
      return res.status(403).send('Access denied. Super Admin only.');
    }
    next();
  }
  
  module.exports = { isLoggedIn, isSuperAdmin };
  