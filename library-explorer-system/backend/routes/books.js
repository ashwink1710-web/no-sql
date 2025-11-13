const express = require('express');
const router = express.Router();
const bookCtrl = require('../controllers/bookController');
const { requireAuth, requireAdmin } = require('../middleware/auth');

/* public */
router.get('/', bookCtrl.list);
router.get('/:id', bookCtrl.get);

/* admin */
router.post('/', requireAuth, requireAdmin, bookCtrl.create);
router.put('/:id', requireAuth, requireAdmin, bookCtrl.update);
router.delete('/:id', requireAuth, requireAdmin, bookCtrl.remove);

module.exports = router;
