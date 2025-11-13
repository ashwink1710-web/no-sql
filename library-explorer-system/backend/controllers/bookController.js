const Book = require('../models/Book');

/**
 * Create a book (admin)
 */
exports.create = async (req, res) => {
  try {
    const body = req.body;
    const book = new Book({
      title: body.title,
      authors: body.authors || [],
      isbn: body.isbn,
      genres: body.genres || [],
      publicationDate: body.publicationDate,
      description: body.description,
      coverUrl: body.coverUrl,
      copiesTotal: body.copiesTotal || 1,
      copiesAvailable: body.copiesAvailable ?? (body.copiesTotal || 1),
      metadata: body.metadata || {}
    });
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * List and search books
 */
exports.list = async (req, res) => {
  try {
    const q = req.query.q;
    const filter = {};
    if (q) filter.$text = { $search: q };
    const books = await Book.find(filter).limit(200);
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Get book by id
 */
exports.get = async (req, res) => {
  try {
    const b = await Book.findById(req.params.id);
    if (!b) return res.status(404).json({ message: 'Book not found' });
    res.json(b);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Update book (admin)
 */
exports.update = async (req, res) => {
  try {
    const b = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!b) return res.status(404).json({ message: 'Not found' });
    res.json(b);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Delete book (admin)
 */
exports.remove = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
