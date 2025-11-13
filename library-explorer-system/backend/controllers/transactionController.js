const Transaction = require('../models/Transaction');
const Book = require('../models/Book');
const User = require('../models/User');

/**
 * Borrow a book with wallet balance deduction
 */
exports.borrowWithPayment = async (req, res) => {
  try {
    const userId = req.user._id;
    const { bookId } = req.body;

    // Fee structure (in rupees)
    const borrowalFee = 199;

    // Get user and book
    const user = await User.findById(userId);
    const book = await Book.findById(bookId);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (!book) {
      return res.status(404).json({ success: false, message: 'Book not found' });
    }

    if (book.copiesAvailable <= 0) {
      return res.status(400).json({ success: false, message: 'No copies available' });
    }

    // Check if user already borrowed this book
    const existingBorrow = await Transaction.findOne({
      userId,
      bookId,
      type: 'BORROW',
      returned: false,
    });

    if (existingBorrow) {
      return res.status(400).json({ success: false, message: 'You have already borrowed this book' });
    }

    // Check user has sufficient balance
    if (user.userBalance < borrowalFee) {
      return res.status(400).json({ 
        success: false, 
        message: `Insufficient balance. Need ₹${borrowalFee}, you have ₹${user.userBalance}`,
        userBalance: user.userBalance,
        required: borrowalFee
      });
    }

    // Deduct from user balance
    user.userBalance -= borrowalFee;
    await user.save();

    console.log(`✅ Deducted ₹${borrowalFee} from user balance. New balance: ₹${user.userBalance}`);

    // Update book availability
    book.copiesAvailable -= 1;
    await book.save();

    // Create transaction record
    const dueDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000); // 14 days
    const transaction = new Transaction({
      userId,
      bookId,
      type: 'BORROW',
      date: new Date(),
      dueDate,
      returned: false,
      borrowalFee: borrowalFee,
      status: 'active',
    });

    await transaction.save();

    console.log(`✅ Book borrowed successfully. Transaction ID: ${transaction._id}`);

    res.status(201).json({
      success: true,
      message: 'Borrowed Successfully! ✓',
      transaction,
      userBalance: user.userBalance,
      amountDeducted: borrowalFee,
      dueDate: transaction.dueDate,
    });

  } catch (error) {
    console.error('❌ Borrow error:', error.message);
    res.status(500).json({ 
      success: false,
      message: 'Error processing borrow', 
      error: error.message 
    });
  }
};

/**
 * Get user's wallet balance
 */
exports.getUserBalance = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({
      success: true,
      userBalance: user.userBalance,
      formattedBalance: `₹${user.userBalance}`,
      name: user.name,
      email: user.email,
    });
  } catch (error) {
    console.error('Error fetching user balance:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error fetching balance', 
      error: error.message 
    });
  }
};

/**
 * Add balance to user account (admin only)
 */
exports.addBalance = async (req, res) => {
  try {
    const { userId, amount, description } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid amount' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    user.userBalance += amount;
    await user.save();

    console.log(`✅ Added ₹${amount} to ${user.name}. New balance: ₹${user.userBalance}`);

    res.json({
      success: true,
      message: `Added ₹${amount} to user account`,
      userBalance: user.userBalance,
      userName: user.name,
      description: description || 'Balance added'
    });
  } catch (error) {
    console.error('Error adding balance:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error adding balance', 
      error: error.message 
    });
  }
};

/**
 * Borrow a book (free borrow)
 */
exports.borrow = async (req, res) => {
  try {
    const userId = req.user._id;
    const { bookId, days = 14 } = req.body;

    const user = await User.findById(userId);
    const book = await Book.findById(bookId);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (!book) {
      return res.status(404).json({ success: false, message: 'Book not found' });
    }

    if (book.copiesAvailable <= 0) {
      return res.status(409).json({ success: false, message: 'No copies available' });
    }

    // Check if user already borrowed this book
    const existingBorrow = await Transaction.findOne({
      userId,
      bookId,
      type: 'BORROW',
      returned: false,
    });

    if (existingBorrow) {
      return res.status(400).json({ success: false, message: 'You have already borrowed this book' });
    }

    // Decrease available copies
    book.copiesAvailable -= 1;
    await book.save();

    // Add to user's borrowed books
    user.borrowedBooks.push(book._id);
    await user.save();

    // Create transaction record
    const dueDate = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
    const tx = new Transaction({
      userId: user._id,
      bookId: book._id,
      type: 'BORROW',
      date: new Date(),
      dueDate,
      returned: false,
      status: 'active'
    });
    await tx.save();

    console.log(`✅ Book borrowed successfully. User: ${user.email}, Book: ${book.title}`);

    res.status(201).json({
      success: true,
      message: 'Borrowed Successfully! ✓',
      transaction: tx,
      dueDate: tx.dueDate,
    });
  } catch (err) {
    console.error('❌ Borrow error:', err.message);
    res.status(500).json({
      success: false,
      message: 'Error processing borrow',
      error: err.message
    });
  }
};

/**
 * Return a book
 */
exports.returnBook = async (req, res) => {
  try {
    const { userId, bookId } = req.body;
    const user = await User.findById(userId);
    const book = await Book.findById(bookId);
    if (!user || !book) return res.status(404).json({ message: 'User or book not found' });

    // find latest borrow tx
    const tx = await Transaction.findOne({ userId, bookId, type: 'BORROW', returned: false }).sort({ date: -1 });
    if (!tx) return res.status(400).json({ message: 'No active borrow transaction found' });

    tx.returned = true;
    await tx.save();

    book.copiesAvailable = Math.min(book.copiesTotal, book.copiesAvailable + 1);
    await book.save();

    user.borrowedBooks = user.borrowedBooks.filter(id => !id.equals(book._id));
    await user.save();

    const retTx = new Transaction({ userId, bookId, type: 'RETURN', returned: true });
    await retTx.save();
    res.json({ message: 'Returned', tx, retTx });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * List transactions (admin) or by user
 */
exports.list = async (req, res) => {
  try {
    const { userId } = req.query;
    const filter = userId ? { userId } : {};
    const txs = await Transaction.find(filter).populate('userId', 'name email').populate('bookId', 'title');
    res.json(txs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Get borrowing history (admin access)
 */
exports.getBorrowingHistory = async (req, res) => {
  try {
    const { userId, status, type, startDate, endDate, page = 1, limit = 10 } = req.query;

    let query = {};

    if (userId) query.userId = userId;
    if (type) query.type = type;
    if (status) query.status = status;

    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    const skip = (page - 1) * limit;

    const transactions = await Transaction.find(query)
      .populate('userId', 'name email phone')
      .populate('bookId', 'title authors ISBN')
      .populate('paymentId')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Transaction.countDocuments(query);

    res.json({
      transactions,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching borrowing history:', error);
    res.status(500).json({ message: 'Error fetching borrowing history', error: error.message });
  }
};

/**
 * Get borrowing statistics
 */
exports.getBorrowingStats = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    let matchStage = {};

    if (startDate || endDate) {
      matchStage.createdAt = {};
      if (startDate) matchStage.createdAt.$gte = new Date(startDate);
      if (endDate) matchStage.createdAt.$lte = new Date(endDate);
    }

    const borrowStats = await Transaction.aggregate([
      { $match: { ...matchStage, type: 'BORROW' } },
      {
        $group: {
          _id: null,
          totalBorrows: { $sum: 1 },
          activeLoans: {
            $sum: {
              $cond: [{ $eq: ['$returned', false] }, 1, 0],
            },
          },
        },
      },
    ]);

    const returnStats = await Transaction.aggregate([
      { $match: { ...matchStage, type: 'RETURN' } },
      {
        $group: {
          _id: null,
          totalReturns: { $sum: 1 },
        },
      },
    ]);

    const overdueLoans = await Transaction.find({
      type: 'BORROW',
      returned: false,
      dueDate: { $lt: new Date() },
    }).countDocuments();

    res.json({
      borrowStats: borrowStats[0] || { totalBorrows: 0, activeLoans: 0 },
      returnStats: returnStats[0] || { totalReturns: 0 },
      overdueLoans,
    });
  } catch (error) {
    console.error('Error fetching borrowing statistics:', error);
    res.status(500).json({ message: 'Error fetching statistics', error: error.message });
  }
};
