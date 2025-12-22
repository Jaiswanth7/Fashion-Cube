const User = require('../models/User');
const TypedError = require('./ErrorHandler');

function ensureAdmin(req, res, next) {
  if (!req.user || !req.user._id) {
    let err = new TypedError('admin', 401, 'invalid_field', {
      message: "Unauthorized"
    })
    return next(err)
  }
  User.getUserById(req.user._id, function (err, user) {
    if (err) return next(err);
    if (user && user.admin === 'true') {
      next();
    } else {
      let err = new TypedError('admin', 403, 'invalid_field', {
        message: "Access denied. Admin only."
      })
      return next(err)
    }
  });
}

module.exports = ensureAdmin;
