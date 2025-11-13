const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { requireAuth, requireAdmin } = require('../middleware/auth');

// User routes
router.post('/process', requireAuth, paymentController.processPayment);
router.get('/my-history', requireAuth, paymentController.getUserPaymentHistory);
router.get('/user/balance', requireAuth, paymentController.getUserBalance);

// Admin routes
router.get('/history', requireAuth, requireAdmin, paymentController.getPaymentHistory);
router.get('/details/:id', requireAuth, requireAdmin, paymentController.getPaymentDetails);
router.get('/statistics', requireAuth, requireAdmin, paymentController.getPaymentStats);
router.post('/refund/:id', requireAuth, requireAdmin, paymentController.refundPayment);
router.get('/admin/balance', requireAuth, requireAdmin, paymentController.getAdminBalance);
router.post('/admin/withdraw', requireAuth, requireAdmin, paymentController.withdrawAdminBalance);

module.exports = router;
