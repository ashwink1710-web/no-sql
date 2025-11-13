import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
    window.location.reload();
  };

  return (
    <header className="header">
      <div className="container">
        <h1><a href="/">📚 Library Explorer</a></h1>
        <nav>
          <a href="/">Home</a>
          {token ? (
            <>
              <span>Welcome, {user.name}</span>
              {user.role === 'admin' && (
                <div className="admin-menu">
                  <a href="/admin">Admin Panel</a>
                  <a href="/admin/payments">💳 Payments</a>
                  <a href="/admin/borrowing">📚 Borrowing History</a>
                </div>
              )}
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <a href="/login">Login</a>
              <a href="/register">Register</a>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
