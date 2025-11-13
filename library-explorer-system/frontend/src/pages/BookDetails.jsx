import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BorrowBookModal from '../components/BorrowBookModal';
import apiClient from '../services/api';

export default function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBorrowModal, setShowBorrowModal] = useState(false);
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    if (id) {
      apiClient.get(`/books/${id}`)
        .then(r => setBook(r.data))
        .catch(e => console.error('Error:', e))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleBorrow = () => {
    if (!token) {
      navigate('/login');
      return;
    }
    setShowBorrowModal(true);
  };

  const handleBorrowSuccess = () => {
    // Refresh book details to update availability
    apiClient.get(`/books/${id}`).then(r => setBook(r.data));
  };

  if (loading) return <div className="app"><Header /><main className="container"><p>Loading...</p></main><Footer /></div>;
  if (!book) return <div className="app"><Header /><main className="container"><p>Book not found</p></main><Footer /></div>;

  return (
    <div className="app">
      <Header />
      <main className="container">
        <div className="book-details">
          <h1>{book.title}</h1>
          <p><strong>Authors:</strong> {(book.authors || []).join(', ')}</p>
          <p><strong>ISBN:</strong> {book.isbn || 'N/A'}</p>
          <p><strong>Genres:</strong> {(book.genres || []).join(', ')}</p>
          <p><strong>Description:</strong> {book.description || 'No description available'}</p>
          <p><strong>Available:</strong> {book.copiesAvailable} / {book.copiesTotal}</p>
          <button 
            onClick={handleBorrow} 
            disabled={book.copiesAvailable === 0}
            className="borrow-btn"
          >
            {book.copiesAvailable > 0 ? 'Borrow Book' : 'Out of Stock'}
          </button>
        </div>

        {showBorrowModal && (
          <BorrowBookModal 
            book={book} 
            onClose={() => setShowBorrowModal(false)}
            onSuccess={handleBorrowSuccess}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}
