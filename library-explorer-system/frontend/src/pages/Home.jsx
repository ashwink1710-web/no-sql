import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';
import apiClient from '../services/api';

export default function Home() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBooks('');
  }, []);

  const fetchBooks = async (query) => {
    setLoading(true);
    try {
      const response = await apiClient.get('/books', { params: { q: query } });
      setBooks(response.data);
    } catch (error) {
      console.error('Error fetching books:', error);
    }
    setLoading(false);
  };

  return (
    <div className="app">
      <Header />
      <main className="container">
        <section className="hero">
          <h2>Welcome to Library Explorer</h2>
          <p>Discover and manage your favorite books</p>
        </section>
        <SearchBar onSearch={fetchBooks} />
        <section className="books-section">
          {loading && <p>Loading books...</p>}
          {!loading && books.length === 0 && <p>No books found.</p>}
          <div className="books-grid">
            {books.map(book => <BookCard key={book._id} book={book} />)}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
