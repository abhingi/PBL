const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { signToken } = require('../middleware/auth');

exports.showLogin = (req, res) => res.render('auth/login', { mode: 'login' });
exports.showSignup = (req, res) => res.render('auth/login', { mode: 'signup' });

exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed });
    const token = signToken({ id: user._id, name: user.name, email: user.email });
    res.cookie('token', token, { httpOnly: true, sameSite: 'lax' });
    res.redirect('/blogs');
  } catch (err) { res.status(400).send('Signup failed'); }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).send('Invalid credentials');
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).send('Invalid credentials');
    const token = signToken({ id: user._id, name: user.name, email: user.email });
    res.cookie('token', token, { httpOnly: true, sameSite: 'lax' });
    res.redirect('/blogs');
  } catch (err) { res.status(500).send('Login failed'); }
};
exports.logout = (req, res) => { res.clearCookie('token'); res.redirect('/'); };
