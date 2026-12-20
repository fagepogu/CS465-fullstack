const express = require('express');
const jwt = require('jsonwebtoken');
const trips = require('../controllers/trips');
const auth = require('../controllers/authentication');
const bookings = require('../controllers/bookings');
const Booking = require('../models/booking');
const User = require('../models/user');
const router = express.Router();

const handle = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

function authenticateJWT(req, res, next) {
  const match = /^Bearer (\S+)$/i.exec(req.get('authorization') ?? '');
  if (!match) return res.status(401).json({ message: 'Sign in required.' });
  try {
    req.auth = jwt.verify(match[1], process.env.JWT_SECRET, { algorithms: ['HS256'] });
  } catch {
    return res.status(401).json({ message: 'Sign in required.' });
  }
  return next();
}

function staffOnly(req, res, next) {
  if (req.auth.staff !== true || !auth.isStaff(req.auth.email)) {
    return res.status(403).json({ message: 'Staff access required.' });
  }
  return next();
}

router.post('/register', handle(auth.register));
router.post('/login', handle(auth.login));
router.route('/trips').get(handle(trips.tripsList))
  .post(authenticateJWT, staffOnly, handle(trips.tripsAddTrip));
router.route('/trips/:tripCode').get(handle(trips.tripsFindByCode))
  .put(authenticateJWT, staffOnly, handle(trips.tripsUpdateTrip))
  .delete(authenticateJWT, staffOnly, handle(trips.tripsRemoveTrip));
router.get('/trips/:tripCode/options', handle(bookings.options));
router.route('/reservations').get(authenticateJWT, handle(bookings.list))
  .post(authenticateJWT, handle(bookings.book));
router.get('/admin/reservations', authenticateJWT, staffOnly, handle(async (req, res) => {
  res.json(await Booking.find().select('tripCode membernumber totalprice createdAt').sort('-createdAt').lean());
}));
router.get('/admin/users', authenticateJWT, staffOnly, handle(async (req, res) => {
  res.json(await User.find().select('name email').sort('name').lean());
}));
router.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.code === 11000) return res.status(409).json({ message: 'This record already exists.' });
  if (error.name === 'ValidationError') return res.status(400).json({ message: 'Check the information you entered.' });
  return res.status(500).json({ message: 'The request could not be completed.' });
});

module.exports = router;
