const express = require('express');
const router = express.Router();
const userCtrl = require('../controllers/userController');
const { requireAuth, requireAdmin } = require('../middleware/auth');

/* auth */
router.post('/register', userCtrl.register);
router.post('/login', userCtrl.login);

/* protected */
router.get('/me', requireAuth, userCtrl.me);
router.get('/', requireAuth, requireAdmin, userCtrl.list);

module.exports = router;
