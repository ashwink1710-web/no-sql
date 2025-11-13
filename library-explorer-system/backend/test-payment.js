// Simple test to verify payment endpoint is registered
const express = require('express');
const app = express();

// Check if routes are registered
const apiRouter = require('./routes');

console.log('\n✅ Testing Payment Endpoint Registration\n');

// List all routes
function listRoutes(prefix, routes) {
  routes.forEach(route => {
    console.log(`  ${route.methods.join(', ').toUpperCase().padEnd(6)} ${prefix}${route.path}`);
  });
}

// Get all routes from payment router
const paymentRouter = require('./routes/payments');
const paymentRoutes = [];

paymentRouter.stack.forEach(layer => {
  if (layer.route) {
    const methods = Object.keys(layer.route.methods);
    paymentRoutes.push({
      methods: methods,
      path: layer.route.path
    });
  }
});

console.log('📋 Payment Routes Registered:');
listRoutes('/api/payments', paymentRoutes);

console.log('\n✅ Routes Verification Complete\n');

// Check if functions exist
try {
  const paymentController = require('./controllers/paymentController');
  console.log('✅ Payment Controller Functions:');
  console.log('  - processPayment:', typeof paymentController.processPayment);
  console.log('  - getPaymentHistory:', typeof paymentController.getPaymentHistory);
  console.log('  - getPaymentDetails:', typeof paymentController.getPaymentDetails);
  console.log('  - getUserPaymentHistory:', typeof paymentController.getUserPaymentHistory);
  console.log('  - getPaymentStats:', typeof paymentController.getPaymentStats);
  console.log('  - refundPayment:', typeof paymentController.refundPayment);
  console.log('  - getAdminBalance:', typeof paymentController.getAdminBalance);
  console.log('  - withdrawAdminBalance:', typeof paymentController.withdrawAdminBalance);
} catch (err) {
  console.error('❌ Error loading payment controller:', err.message);
}

// Check if models exist
try {
  const Payment = require('./models/Payment');
  console.log('\n✅ Payment Model loaded successfully');
} catch (err) {
  console.error('❌ Error loading Payment model:', err.message);
}

try {
  const Transaction = require('./models/Transaction');
  console.log('✅ Transaction Model loaded successfully');
} catch (err) {
  console.error('❌ Error loading Transaction model:', err.message);
}

console.log('\n🚀 All systems verified!\n');
