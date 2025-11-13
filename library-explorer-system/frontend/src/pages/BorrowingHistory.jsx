import React, { useState, useEffect } from 'react';
import apiClient from '../services/api';
import '../styles/BorrowingHistory.css';

const BorrowingHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    type: '',
    status: '',
    startDate: '',
    endDate: '',
  });
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, pages: 1 });
  const [stats, setStats] = useState({});

  useEffect(() => {
    fetchTransactions();
    fetchStats();
  }, [filters, pagination.page]);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: pagination.page,
        limit: pagination.limit,
        ...(filters.type && { type: filters.type }),
        ...(filters.status && { status: filters.status }),
        ...(filters.startDate && { startDate: filters.startDate }),
        ...(filters.endDate && { endDate: filters.endDate }),
      });

      const response = await apiClient.get(`/api/transactions/history?${params}`);
      setTransactions(response.data.transactions);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error('Error fetching transactions:', error);
      alert('Failed to load borrowing history');
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const params = new URLSearchParams({
        ...(filters.startDate && { startDate: filters.startDate }),
        ...(filters.endDate && { endDate: filters.endDate }),
      });

      const response = await apiClient.get(`/api/transactions/statistics?${params}`);
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching statistics:', error);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getDaysRemaining = (dueDate) => {
    const now = new Date();
    const due = new Date(dueDate);
    const diff = due - now;
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

    if (days < 0) {
      return { days: Math.abs(days), type: 'overdue' };
    }
    return { days, type: 'active' };
  };

  const getTypeIcon = (type) => {
    return type === 'BORROW' ? '📤' : '📥';
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      completed: 'badge-success',
      active: 'badge-info',
      overdue: 'badge-danger',
      pending: 'badge-warning',
    };

    return (
      <span className={`badge ${statusColors[status] || 'badge-secondary'}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  if (loading && transactions.length === 0) {
    return <div className="loading">Loading borrowing history...</div>;
  }

  return (
    <div className="borrowing-history-container">
      <div className="borrowing-header">
        <h1>📚 Borrowing History</h1>
        <p>Track all book borrowing and return transactions</p>
      </div>

      {/* Statistics */}
      <div className="borrowing-stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.borrowStats?.totalBorrows || 0}</div>
          <div className="stat-label">Total Borrows</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.borrowStats?.activeLoans || 0}</div>
          <div className="stat-label">Active Loans</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.returnStats?.totalReturns || 0}</div>
          <div className="stat-label">Total Returns</div>
        </div>
        <div className="stat-card alert-card">
          <div className="stat-value">{stats.overdueLoans || 0}</div>
          <div className="stat-label">Overdue Loans</div>
        </div>
      </div>

      {/* Filters */}
      <div className="borrowing-filters">
        <div className="filter-group">
          <label htmlFor="type">Type:</label>
          <select
            id="type"
            name="type"
            value={filters.type}
            onChange={handleFilterChange}
            className="filter-input"
          >
            <option value="">All</option>
            <option value="BORROW">Borrow</option>
            <option value="RETURN">Return</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="status">Status:</label>
          <select
            id="status"
            name="status"
            value={filters.status}
            onChange={handleFilterChange}
            className="filter-input"
          >
            <option value="">All</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="overdue">Overdue</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="startDate">From:</label>
          <input
            type="date"
            id="startDate"
            name="startDate"
            value={filters.startDate}
            onChange={handleFilterChange}
            className="filter-input"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="endDate">To:</label>
          <input
            type="date"
            id="endDate"
            name="endDate"
            value={filters.endDate}
            onChange={handleFilterChange}
            className="filter-input"
          />
        </div>

        <button
          className="btn btn-secondary"
          onClick={() => {
            setFilters({ type: '', status: '', startDate: '', endDate: '' });
            setPagination((prev) => ({ ...prev, page: 1 }));
          }}
        >
          Clear Filters
        </button>
      </div>

      {/* Transactions Table */}
      <div className="borrowing-table-wrapper">
        <table className="borrowing-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>User</th>
              <th>Book</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Returned</th>
            </tr>
          </thead>
          <tbody>
            {transactions.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center">
                  No borrowing records found
                </td>
              </tr>
            ) : (
              transactions.map((transaction) => {
                const daysInfo = transaction.dueDate
                  ? getDaysRemaining(transaction.dueDate)
                  : null;
                return (
                  <tr key={transaction._id} className={`status-${transaction.status || 'active'}`}>
                    <td>{formatDate(transaction.createdAt)}</td>
                    <td className="type-cell">
                      {getTypeIcon(transaction.type)} {transaction.type}
                    </td>
                    <td>
                      <strong>{transaction.userId?.name}</strong>
                      <br />
                      <small>{transaction.userId?.email}</small>
                    </td>
                    <td>{transaction.bookId?.title}</td>
                    <td>
                      {transaction.dueDate ? (
                        <div>
                          {formatDate(transaction.dueDate)}
                          {daysInfo && (
                            <div className={`days-remaining ${daysInfo.type}`}>
                              {daysInfo.type === 'overdue'
                                ? `📌 ${daysInfo.days} days overdue`
                                : `📌 ${daysInfo.days} days remaining`}
                            </div>
                          )}
                        </div>
                      ) : (
                        '-'
                      )}
                    </td>
                    <td>{getStatusBadge(transaction.status || 'active')}</td>
                    <td className="text-center">
                      {transaction.returned ? (
                        <span className="badge badge-success">✓ Yes</span>
                      ) : (
                        <span className="badge badge-warning">✗ No</span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination.pages > 1 && (
        <div className="pagination">
          <button
            disabled={pagination.page === 1}
            onClick={() => setPagination((prev) => ({ ...prev, page: prev.page - 1 }))}
            className="btn btn-sm"
          >
            ← Previous
          </button>
          <span className="page-info">
            Page {pagination.page} of {pagination.pages}
          </span>
          <button
            disabled={pagination.page === pagination.pages}
            onClick={() => setPagination((prev) => ({ ...prev, page: prev.page + 1 }))}
            className="btn btn-sm"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

export default BorrowingHistory;
