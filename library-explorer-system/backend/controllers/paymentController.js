const Payment = require('../models/Payment');
const Transaction = require('../models/Transaction');
const Book = require('../models/Book');
const User = require('../models/User');

/**
 * Process payment for book borrowing
 * Deducts from user's wallet balance (₹1000 initial credit)
 */
const processPayment = async (req, res) => {
  try {
    const { bookId, paymentMethod, cardDetails } = req.body;
    const userId = req.user._id;

    console.log(`\n📝 Processing payment for user: ${userId}, book: ${bookId}`);

    // Validate input
    if (!bookId || !paymentMethod) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    // Get user and check balance
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Validate book exists and has available copies
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ success: false, message: 'Book not found' });
    }

    if (book.copiesAvailable <= 0) {
      return res.status(400).json({ success: false, message: 'Book is not available for borrowing' });
    }

    // Check if user already borrowed this book and hasn't returned it
    const existingBorrow = await Transaction.findOne({
      userId,
      bookId,
      type: 'BORROW',
      returned: false,
    });

    if (existingBorrow) {
      return res.status(400).json({ success: false, message: 'You have already borrowed this book' });
    }

    // Calculate fees (in rupees)
    const borrowalFee = 199;
    const processingFee = paymentMethod === 'cash' ? 0 : 79;
    const totalAmount = borrowalFee + processingFee;

    console.log(`💰 Fee: ₹${borrowalFee} + ₹${processingFee} = ₹${totalAmount}`);

    // CHECK USER BALANCE
    if (user.userBalance < totalAmount) {
      return res.status(400).json({ 
        success: false, 
        message: `Insufficient balance. You have ₹${user.userBalance}, but need ₹${totalAmount}`,
        currentBalance: user.userBalance,
        requiredAmount: totalAmount
      });
    }

    // Generate transaction reference
    const transactionReference = `PAY-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // DEDUCT FROM USER BALANCE
    user.userBalance -= totalAmount;
    await user.save();
    console.log(`💳 Deducted ₹${totalAmount} from user balance. New balance: ₹${user.userBalance}`);

    // Create payment record
    const payment = new Payment({
      userId,
      bookId,
      amount: borrowalFee,
      fee: processingFee,
      totalAmount,
      status: 'completed',
      paymentMethod: 'wallet', // Mark as wallet payment
      cardDetails: null,
      transactionReference,
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    });

    const savedPayment = await payment.save();
    console.log(`✅ Payment created: ${savedPayment._id}`);

    // Create transaction record
    const transaction = new Transaction({
      userId,
      bookId,
      type: 'BORROW',
      date: new Date(),
      dueDate: savedPayment.dueDate,
      returned: false,
      paymentId: savedPayment._id,
      paymentStatus: 'completed',
      borrowalFee: borrowalFee,
      status: 'active',
    });

    const savedTransaction = await transaction.save();
    console.log(`✅ Transaction created: ${savedTransaction._id}`);

    // Update payment with transaction ID
    savedPayment.transactionId = savedTransaction._id;
    await savedPayment.save();

    // Update book availability
    book.copiesAvailable -= 1;
    await book.save();
    console.log(`✅ Book availability: ${book.copiesAvailable} copies left`);

    // Credit admin wallet
    try {
      const admins = await User.find({ role: 'admin' });
      if (admins && admins.length > 0) {
        for (let admin of admins) {
          admin.adminBalance = (admin.adminBalance || 0) + totalAmount;
          await admin.save();
          console.log(`✅ Admin balance updated: ₹${admin.adminBalance}`);
        }
      }
    } catch (adminError) {
      console.warn('⚠️ Could not update admin balance:', adminError.message);
    }

    console.log(`✅ Payment successful!\n`);

    res.status(201).json({
      success: true,
      message: 'Borrowed Successfully! ✓',
      payment: savedPayment,
      transaction: savedTransaction,
      userBalance: user.userBalance,
      remainingBalance: user.userBalance,
    });

  } catch (error) {
    console.error('❌ Payment error:', error.message);
    res.status(500).json({ 
      success: false,
      message: 'Payment failed: ' + error.message 
    });
  }
};

/**
 * Get payment history (admin access)
 */
const getPaymentHistory = async (req, res) => {
  try {
    const { userId, status, startDate, endDate, page = 1, limit = 10 } = req.query;

    let query = {};

    if (userId) query.userId = userId;
    if (status) query.status = status;

    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    const skip = (page - 1) * limit;

    const payments = await Payment.find(query)
      .populate('userId', 'name email')
      .populate('bookId', 'title authors ISBN')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Payment.countDocuments(query);

    res.json({
      payments,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching payment history:', error);
    res.status(500).json({ message: 'Error fetching payment history', error: error.message });
  }
};

/**
 * Get single payment details
 */
const getPaymentDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const payment = await Payment.findById(id)
      .populate('userId', 'name email phone')
      .populate('bookId', 'title authors ISBN genres')
      .populate('transactionId');

    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    res.json(payment);
  } catch (error) {
    console.error('Error fetching payment details:', error);
    res.status(500).json({ message: 'Error fetching payment details', error: error.message });
  }
};

/**
 * Get user's payment history
 */
const getUserPaymentHistory = async (req, res) => {
  try {
    const userId = req.user._id;

    const payments = await Payment.find({ userId })
      .populate('bookId', 'title authors ISBN')
      .sort({ createdAt: -1 });

    res.json(payments);
  } catch (error) {
    console.error('Error fetching user payment history:', error);
    res.status(500).json({ message: 'Error fetching payment history', error: error.message });
  }
};

/**
 * Get payment statistics (admin)
 */
const getPaymentStats = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    let matchStage = { status: 'completed' };

    if (startDate || endDate) {
      matchStage.createdAt = {};
      if (startDate) matchStage.createdAt.$gte = new Date(startDate);
      if (endDate) matchStage.createdAt.$lte = new Date(endDate);
    }

    const stats = await Payment.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$totalAmount' },
          totalFees: { $sum: '$fee' },
          transactionCount: { $sum: 1 },
          avgTransaction: { $avg: '$totalAmount' },
          maxTransaction: { $max: '$totalAmount' },
          minTransaction: { $min: '$totalAmount' },
        },
      },
    ]);

    const failedPayments = await Payment.countDocuments({
      status: 'failed',
      ...(startDate || endDate ? { createdAt: matchStage.createdAt } : {}),
    });

    const paymentMethodBreakdown = await Payment.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: '$paymentMethod',
          count: { $sum: 1 },
          total: { $sum: '$totalAmount' },
        },
      },
    ]);

    res.json({
      stats: stats[0] || { totalRevenue: 0, totalFees: 0, transactionCount: 0 },
      failedPayments,
      paymentMethodBreakdown,
    });
  } catch (error) {
    console.error('Error fetching payment statistics:', error);
    res.status(500).json({ message: 'Error fetching statistics', error: error.message });
  }
};

/**
 * Refund payment
 */
const refundPayment = async (req, res) => {
  try {
    const { id } = req.params;

    const payment = await Payment.findById(id);
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    if (payment.status === 'refunded') {
      return res.status(400).json({ message: 'Payment already refunded' });
    }

    if (payment.status !== 'completed') {
      return res.status(400).json({ message: 'Only completed payments can be refunded' });
    }

    // Update payment status
    payment.status = 'refunded';
    await payment.save();

    // Update transaction status
    if (payment.transactionId) {
      await Transaction.findByIdAndUpdate(payment.transactionId, {
        paymentStatus: 'refunded',
      });
    }

    // Restore book availability
    const book = await Book.findById(payment.bookId);
    if (book) {
      book.copiesAvailable += 1;
      await book.save();
    }

    res.json({
      message: 'Payment refunded successfully',
      payment,
    });
  } catch (error) {
    console.error('Error refunding payment:', error);
    res.status(500).json({ message: 'Error processing refund', error: error.message });
  }
};

/**
 * Get admin wallet balance
 */
const getAdminBalance = async (req, res) => {
  try {
    const admin = await User.findById(req.user._id);
    
    if (!admin || admin.role !== 'admin') {
      return res.status(403).json({ message: 'Only admins can access wallet' });
    }

    const balance = admin.adminBalance || 0;

    res.json({
      adminBalance: balance,
      formattedBalance: `₹${balance.toLocaleString('en-IN', { minimumFractionDigits: 0 })}`,
      admin: {
        name: admin.name,
        email: admin.email,
      }
    });
  } catch (error) {
    console.error('Error fetching admin balance:', error);
    res.status(500).json({ message: 'Error fetching balance', error: error.message });
  }
};

/**
 * Withdraw from admin wallet
 */
const withdrawAdminBalance = async (req, res) => {
  try {
    const { amount, description } = req.body;
    const admin = await User.findById(req.user._id);
    
    if (!admin || admin.role !== 'admin') {
      return res.status(403).json({ message: 'Only admins can withdraw' });
    }

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: 'Invalid amount' });
    }

    if (admin.adminBalance < amount) {
      return res.status(400).json({ message: 'Insufficient balance', currentBalance: admin.adminBalance });
    }

    admin.adminBalance -= amount;
    await admin.save();

    console.log(`✅ Admin ${admin.name} withdrew ₹${amount}. New balance: ₹${admin.adminBalance}`);

    res.json({
      message: 'Withdrawal successful',
      withdrawn: amount,
      remainingBalance: admin.adminBalance,
      description: description || 'Withdrawal processed'
    });
  } catch (error) {
    console.error('Error processing withdrawal:', error);
    res.status(500).json({ message: 'Error processing withdrawal', error: error.message });
  }
};

/**
 * Get user's wallet balance
 */
const getUserBalance = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      success: true,
      userBalance: user.userBalance || 1000,
      formattedBalance: `₹${(user.userBalance || 1000).toLocaleString('en-IN')}`,
      user: {
        name: user.name,
        email: user.email,
      }
    });
  } catch (error) {
    console.error('Error fetching user balance:', error);
    res.status(500).json({ message: 'Error fetching balance', error: error.message });
  }
};

module.exports = {
  processPayment,
  getPaymentHistory,
  getPaymentDetails,
  getUserPaymentHistory,
  getPaymentStats,
  refundPayment,
  getAdminBalance,
  withdrawAdminBalance,
  getUserBalance,
};
