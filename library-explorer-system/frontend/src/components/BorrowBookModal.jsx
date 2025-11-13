import React, { useState } from 'react';
import apiClient from '../services/api';
import '../styles/BorrowBookModal.css';

const BorrowBookModal = ({ book, onClose, onSuccess }) => {
  const [copies, setCopies] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleBorrow = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (copies <= 0) {
      setError('Please select at least 1 copy');
      return;
    }

    if (copies > book.copiesAvailable) {
      setError(`Only ${book.copiesAvailable} copies available`);
      return;
    }

    try {
      setLoading(true);

      const response = await apiClient.post('/api/transactions/borrow', {
        bookId: book._id,
        copies: parseInt(copies),
      });

      if (response.data.success) {
        setSuccess(`✓ Borrowed ${copies} ${copies === 1 ? 'copy' : 'copies'} Successfully!`);
        setTimeout(() => {
          onSuccess(response.data);
          onClose();
        }, 1500);
      } else {
        setError(response.data.message || 'Borrow failed');
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || 'Borrow failed. Please try again.';
      setError(errorMsg);
      console.error('Borrow error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="borrow-modal-overlay">
      <div className="borrow-modal">
        <div className="modal-header">
          <h2>Borrow Book</h2>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-body">
          {/* Book Info */}
          <div className="book-info-section">
            <h3>{book.title}</h3>
            <p>
              <strong>Authors:</strong> {book.authors?.join(', ')}
            </p>
            <p>
              <strong>Available Copies:</strong> {book.copiesAvailable}/{book.copiesTotal}
            </p>
          </div>

          {/* Borrow Info */}
          <div className="borrow-info-section">
            <p className="borrow-period">📅 Borrowing Period: 14 days</p>
            <p className="borrow-free">✓ Free to Borrow - No charges</p>
          </div>

          {/* Copy Selection */}
          <div className="copy-selection-section">
            <label htmlFor="copies">How many copies to rent?</label>
            <div className="copy-input-group">
              <button
                type="button"
                className="copy-btn"
                onClick={() => setCopies(Math.max(1, copies - 1))}
                disabled={copies <= 1}
              >
                −
              </button>
              <input
                type="number"
                id="copies"
                min="1"
                max={book.copiesAvailable}
                value={copies}
                onChange={(e) => setCopies(Math.min(book.copiesAvailable, Math.max(1, parseInt(e.target.value) || 1)))}
                className="copy-input"
              />
              <button
                type="button"
                className="copy-btn"
                onClick={() => setCopies(Math.min(book.copiesAvailable, copies + 1))}
                disabled={copies >= book.copiesAvailable}
              >
                +
              </button>
            </div>
            <p className="copy-info">Selected: <strong>{copies} {copies === 1 ? 'copy' : 'copies'}</strong></p>
          </div>

          {/* Error Message */}
          {error && <div className="alert alert-danger">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          {/* Borrow Form */}
          <form onSubmit={handleBorrow}>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading || copies <= 0 || copies > book.copiesAvailable}
              >
                {loading ? 'Processing...' : `Rent ${copies} ${copies === 1 ? 'Copy' : 'Copies'}`}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BorrowBookModal;
