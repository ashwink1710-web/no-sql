import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import AddBookForm from '../components/AddBookForm';
import apiClient from '../services/api';

export default function AdminDashboard() {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [adminBalance, setAdminBalance] = useState(0);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);

  React.useEffect(() => {
    if (!token || user.role !== 'admin') {
      navigate('/');
    }
  }, [token, user.role, navigate]);

  useEffect(() => {
    fetchBooks();
    fetchAdminBalance();
  }, []);

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get('/books');
      setBooks(response.data);
    } catch (error) {
      console.error('Error fetching books:', error);
    }
    setLoading(false);
  };

  const fetchAdminBalance = async () => {
    try {
      const response = await apiClient.get('/payments/admin/balance');
      setAdminBalance(response.data.adminBalance || 0);
    } catch (error) {
      console.error('Error fetching admin balance:', error);
    }
  };

  const handleWithdraw = async () => {
    const amount = parseFloat(withdrawAmount);
    if (!amount || amount <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    try {
      const response = await apiClient.post('/payments/admin/withdraw', {
        amount,
        description: 'Admin withdrawal'
      });
      alert('Withdrawal successful! ₹' + amount);
      setWithdrawAmount('');
      setShowWithdrawModal(false);
      fetchAdminBalance();
    } catch (error) {
      alert('Withdrawal failed: ' + error.response?.data?.message);
    }
  };

  const handleDeleteBook = async (bookId) => {
    try {
      await apiClient.delete(`/books/${bookId}`);
      setBooks(books.filter(b => b._id !== bookId));
      setDeleteConfirm(null);
      alert('Book deleted successfully!');
    } catch (error) {
      alert('Error deleting book: ' + error.response?.data?.message);
    }
  };

  const handleBookAdded = () => {
    setShowAddForm(false);
    fetchBooks();
  };

  return (
    <div className="app">
      <Header />
      <main className="container">
        <div className="admin-dashboard">
          <h2>📊 Admin Dashboard</h2>
          <p className="welcome-text">Welcome, <strong>{user.name}</strong>!</p>

          {/* Quick Navigation */}
          <div className="admin-quick-nav">
            <a href="/admin" className="nav-btn active">📚 Books</a>
            <a href="/admin/payments" className="nav-btn">💳 Payments</a>
            <a href="/admin/borrowing" className="nav-btn">📋 Borrowing History</a>
          </div>

          {/* Admin Wallet */}
          <div className="admin-wallet-section">
            <div className="wallet-card">
              <h3>💰 Your Wallet</h3>
              <div className="wallet-balance">
                <span className="balance-label">Total Earnings:</span>
                <span className="balance-amount">₹{adminBalance.toLocaleString('en-IN')}</span>
              </div>
              <button 
                className="withdraw-btn"
                onClick={() => setShowWithdrawModal(!showWithdrawModal)}
              >
                {showWithdrawModal ? '✕ Cancel' : '💸 Withdraw'}
              </button>

              {showWithdrawModal && (
                <div className="withdraw-form">
                  <input
                    type="number"
                    placeholder="Enter amount (₹)"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    min="1"
                    max={adminBalance}
                  />
                  <div className="form-actions">
                    <button 
                      className="btn-confirm"
                      onClick={handleWithdraw}
                    >
                      Withdraw
                    </button>
                    <button 
                      className="btn-cancel"
                      onClick={() => {
                        setShowWithdrawModal(false);
                        setWithdrawAmount('');
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <section className="admin-section">
            <div className="section-header">
              <h3>📚 Book Management</h3>
              <button 
                className="add-book-btn"
                onClick={() => setShowAddForm(!showAddForm)}
              >
                {showAddForm ? '✕ Cancel' : '+ Add New Book'}
              </button>
            </div>

            {showAddForm && (
              <div className="add-book-container">
                <AddBookForm onBookAdded={handleBookAdded} />
              </div>
            )}

            <div className="books-management">
              <h4>All Books ({books.length})</h4>
              {loading && <p>Loading books...</p>}
              {!loading && books.length === 0 && <p>No books found.</p>}
              
              {!loading && books.length > 0 && (
                <div className="books-table">
                  <div className="table-header">
                    <div className="col-title">Title</div>
                    <div className="col-authors">Authors</div>
                    <div className="col-genres">Genres</div>
                    <div className="col-copies">Copies</div>
                    <div className="col-actions">Actions</div>
                  </div>
                  {books.map(book => (
                    <div key={book._id} className="table-row">
                      <div className="col-title">
                        <strong>{book.title}</strong>
                      </div>
                      <div className="col-authors">
                        {(book.authors || []).join(', ')}
                      </div>
                      <div className="col-genres">
                        {(book.genres || []).join(', ')}
                      </div>
                      <div className="col-copies">
                        <span className="badge">{book.copiesAvailable}/{book.copiesTotal}</span>
                      </div>
                      <div className="col-actions">
                        <button className="edit-btn">Edit</button>
                        {deleteConfirm === book._id ? (
                          <>
                            <button 
                              className="confirm-delete-btn"
                              onClick={() => handleDeleteBook(book._id)}
                            >
                              Confirm
                            </button>
                            <button 
                              className="cancel-delete-btn"
                              onClick={() => setDeleteConfirm(null)}
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <button 
                            className="delete-btn"
                            onClick={() => setDeleteConfirm(book._id)}
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          <section className="admin-section stats">
            <h3>📈 Quick Stats</h3>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">{books.length}</div>
                <div className="stat-label">Total Books</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">
                  {books.reduce((sum, b) => sum + b.copiesTotal, 0)}
                </div>
                <div className="stat-label">Total Copies</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">
                  {books.reduce((sum, b) => sum + (b.copiesTotal - b.copiesAvailable), 0)}
                </div>
                <div className="stat-label">Books Borrowed</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">
                  {books.reduce((sum, b) => sum + b.copiesAvailable, 0)}
                </div>
                <div className="stat-label">Available Copies</div>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
