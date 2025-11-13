const express = require('express');
const router = express.Router();
const txCtrl = require('../controllers/transactionController');
const { requireAuth, requireAdmin } = require('../middleware/auth');

/* user actions */
router.post('/borrow', requireAuth, txCtrl.borrow);
router.post('/return', requireAuth, txCtrl.returnBook);
router.post('/borrow-with-payment', requireAuth, txCtrl.borrowWithPayment);
router.get('/balance', requireAuth, txCtrl.getUserBalance);

/* admin listing */
router.get('/', requireAuth, requireAdmin, txCtrl.list);
router.get('/history', requireAuth, requireAdmin, txCtrl.getBorrowingHistory);
router.get('/statistics', requireAuth, requireAdmin, txCtrl.getBorrowingStats);

/* admin wallet management */
router.post('/add-balance', requireAuth, requireAdmin, txCtrl.addBalance);

module.exports = router;
