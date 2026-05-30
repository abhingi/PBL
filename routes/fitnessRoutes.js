const router = require('express').Router();
const { requireAuth } = require('../middleware/auth');
const c = require('../controllers/fitnessController');
router.get('/', requireAuth, c.page);
module.exports = router;
