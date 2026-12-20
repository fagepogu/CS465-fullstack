const router = require('express').Router();
const portfolio = require('../controllers/portfolio');

router.get(['/login', '/signup'], (req, res) => portfolio.authPage(req, res));
router.post(['/login', '/signup'], portfolio.signIn);
router.post('/logout', portfolio.logout);
router.get('/admin', (req, res) => res.redirect(process.env.TRAVLR_ADMIN_URL || 'http://localhost:4200'));

module.exports = router;
