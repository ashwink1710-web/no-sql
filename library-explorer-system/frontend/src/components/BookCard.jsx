import React from 'react';
import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <div className="book-card">
      <h3><Link to={`/books/${book._id}`}>{book.title}</Link></h3>
      <div className="authors">Authors: {(book.authors || []).join(', ')}</div>
      <div className="genres">Genres: {(book.genres || []).join(', ')}</div>
      <div className="availability">Available: {book.copiesAvailable}/{book.copiesTotal}</div>
    </div>
  );
}
