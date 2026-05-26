const router = require('express').Router();
const { requireAuth } = require('../middleware/auth');
const c = require('../controllers/profileController');
router.get('/', requireAuth, c.dashboard);
module.exports = router;
