const express = require('express');
const router = express.Router();

router.use('/users', require('./users'));
router.use('/books', require('./books'));
router.use('/transactions', require('./transactions'));

module.exports = router;
