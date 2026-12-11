const { User } = require('../models');

async function attachCurrentUser(req, res, next) {
  res.locals.currentUser = null;
  res.locals.successMessages = req.flash('success');
  res.locals.errorMessages = req.flash('error');
  if (req.session.userId) {
    try {
      const user = await User.findByPk(req.session.userId);
      if (user && user.IsActive) {
        req.user = user;
        res.locals.currentUser = user;
      } else {
        req.session.destroy(() => {});
      }
    } catch (error) {
      return next(error);
    }
  }
  next();
}

function requireAuth(req, res, next) {
  if (!req.user) {
    req.flash('error', 'Please log in to continue.');
    return res.redirect('/auth/login');
  }
  next();
}

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) return res.redirect('/auth/login');
    if (!roles.includes(req.user.Role)) return res.status(403).render('errors/403', { title: 'Access denied' });
    next();
  };
}

module.exports = { attachCurrentUser, requireAuth, requireRole };
