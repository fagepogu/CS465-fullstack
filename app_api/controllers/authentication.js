const User = require('../models/user');
const passport = require('passport');

function isStaff(email) {
  return typeof email === 'string' && (process.env.TRAVLR_STAFF_EMAILS ?? '')
    .split(',').some(address => address.trim().toLowerCase() === email.toLowerCase());
}

async function register(req, res) {
  const { name, email, password } = req.body;
  if (![name, email, password].every(value => typeof value === 'string' && value.trim()) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || password.length < 8 || password.length > 256) {
    return res.status(400).json({ message: 'Enter a name, valid email, and password of 8 to 256 characters.' });
  }
  const address = email.trim().toLowerCase();
  if (isStaff(address)) return res.status(403).json({ message: 'This address is reserved for staff.' });
  const user = new User({ name: name.trim(), email: address });
  user.setPassword(password);
  await user.save();
  return res.status(201).json({ token: user.generateJWT() });
}

function login(req, res, next) {
  if (typeof req.body.email !== 'string' || typeof req.body.password !== 'string' ||
      !req.body.email.trim() || !req.body.password || req.body.password.length > 256) {
    return res.status(400).json({ message: 'Enter your email and password.' });
  }
  req.body.email = req.body.email.trim();
  return passport.authenticate('local', (error, user) => {
    if (error) return next(error);
    if (!user) return res.status(401).json({ message: 'Email or password is incorrect.' });
    return res.json({ token: user.generateJWT(isStaff(user.email)) });
  })(req, res, next);
}

module.exports = { register, login, isStaff };
