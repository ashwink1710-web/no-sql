import React, { useState } from 'react';
import apiClient from '../services/api';

export default function AddBookForm({ onBookAdded }) {
  const [formData, setFormData] = useState({
    title: '',
    authors: '',
    isbn: '',
    genres: '',
    description: '',
    copiesTotal: 1
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Parse comma-separated values
      const authors = formData.authors.split(',').map(a => a.trim()).filter(a => a);
      const genres = formData.genres.split(',').map(g => g.trim()).filter(g => g);

      if (!formData.title || authors.length === 0) {
        setError('Title and at least one author are required');
        setLoading(false);
        return;
      }

      const payload = {
        title: formData.title,
        authors,
        isbn: formData.isbn || undefined,
        genres,
        description: formData.description,
        copiesTotal: parseInt(formData.copiesTotal, 10) || 1,
        copiesAvailable: parseInt(formData.copiesTotal, 10) || 1
      };

      await apiClient.post('/books', payload);
      setSuccess('Book added successfully!');
      
      // Reset form
      setFormData({
        title: '',
        authors: '',
        isbn: '',
        genres: '',
        description: '',
        copiesTotal: 1
      });

      // Callback to refresh book list
      if (onBookAdded) onBookAdded();

      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Error adding book');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-book-form">
      <h3>Add New Book</h3>
      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Book Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter book title"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="authors">Authors (comma-separated) *</label>
          <input
            type="text"
            id="authors"
            name="authors"
            value={formData.authors}
            onChange={handleChange}
            placeholder="e.g., John Smith, Jane Doe"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="isbn">ISBN</label>
          <input
            type="text"
            id="isbn"
            name="isbn"
            value={formData.isbn}
            onChange={handleChange}
            placeholder="e.g., 978-0123456789"
          />
        </div>

        <div className="form-group">
          <label htmlFor="genres">Genres (comma-separated)</label>
          <input
            type="text"
            id="genres"
            name="genres"
            value={formData.genres}
            onChange={handleChange}
            placeholder="e.g., Fiction, Classic, Romance"
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter book description"
            rows="4"
          />
        </div>

        <div className="form-group">
          <label htmlFor="copiesTotal">Number of Copies</label>
          <input
            type="number"
            id="copiesTotal"
            name="copiesTotal"
            value={formData.copiesTotal}
            onChange={handleChange}
            min="1"
            required
          />
        </div>

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Adding Book...' : 'Add Book'}
        </button>
      </form>
    </div>
  );
}
