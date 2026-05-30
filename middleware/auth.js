const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';

exports.attachUser = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return next();
  try {
    req.user = jwt.verify(token, JWT_SECRET);
  } catch (e) {
    res.clearCookie('token');
  }
  next();
};

exports.requireAuth = (req, res, next) => {
  if (!req.user) return res.redirect('/login');
  next();
};

exports.signToken = (payload) => jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
