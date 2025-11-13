import React, { useState, useEffect } from 'react';
import apiClient from '../services/api';
import '../styles/PaymentHistory.css';

const PaymentHistory = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    startDate: '',
    endDate: '',
    userId: '',
  });
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, pages: 1 });
  const [stats, setStats] = useState({});
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showRefundModal, setShowRefundModal] = useState(false);

  useEffect(() => {
    fetchPayments();
    fetchStats();
  }, [filters, pagination.page]);

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: pagination.page,
        limit: pagination.limit,
        ...(filters.status && { status: filters.status }),
        ...(filters.startDate && { startDate: filters.startDate }),
        ...(filters.endDate && { endDate: filters.endDate }),
        ...(filters.userId && { userId: filters.userId }),
      });

      const response = await apiClient.get(`/api/payments/history?${params}`);
      setPayments(response.data.payments);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error('Error fetching payments:', error);
      alert('Failed to load payment history');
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

      const response = await apiClient.get(`/api/payments/statistics?${params}`);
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

  const handleRefund = async (paymentId) => {
    if (!window.confirm('Are you sure you want to refund this payment?')) {
      return;
    }

    try {
      await apiClient.post(`/api/payments/refund/${paymentId}`);
      alert('Payment refunded successfully');
      fetchPayments();
      setShowRefundModal(false);
    } catch (error) {
      console.error('Error refunding payment:', error);
      alert('Failed to refund payment');
    }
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

  const formatCurrency = (amount) => {
    return `₹${Math.round(amount)}`;
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      completed: 'badge-success',
      pending: 'badge-warning',
      failed: 'badge-danger',
      refunded: 'badge-info',
    };

    return (
      <span className={`badge ${statusColors[status] || 'badge-secondary'}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  if (loading && payments.length === 0) {
    return <div className="loading">Loading payment history...</div>;
  }

  return (
    <div className="payment-history-container">
      <div className="payment-header">
        <h1>💳 Payment History</h1>
        <p>Manage and monitor all payment transactions</p>
      </div>

      {/* Statistics */}
      <div className="payment-stats-grid">
        <div className="stat-card">
          <div className="stat-value">{formatCurrency(stats.stats?.totalRevenue || 0)}</div>
          <div className="stat-label">Total Revenue</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.stats?.transactionCount || 0}</div>
          <div className="stat-label">Total Transactions</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{formatCurrency(stats.stats?.avgTransaction || 0)}</div>
          <div className="stat-label">Average Transaction</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.failedPayments || 0}</div>
          <div className="stat-label">Failed Payments</div>
        </div>
      </div>

      {/* Payment Method Breakdown */}
      {stats.paymentMethodBreakdown && stats.paymentMethodBreakdown.length > 0 && (
        <div className="payment-method-breakdown">
          <h3>Payment Method Breakdown</h3>
          <div className="method-cards">
            {stats.paymentMethodBreakdown.map((method) => (
              <div key={method._id} className="method-card">
                <div className="method-name">
                  {method._id === 'credit_card' && '💳 Credit Card'}
                  {method._id === 'debit_card' && '🏦 Debit Card'}
                  {method._id === 'digital_wallet' && '📱 Digital Wallet'}
                  {method._id === 'cash' && '💵 Cash'}
                </div>
                <div className="method-count">{method.count} payments</div>
                <div className="method-total">{formatCurrency(method.total)}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="payment-filters">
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
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
            <option value="refunded">Refunded</option>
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
            setFilters({ status: '', startDate: '', endDate: '', userId: '' });
            setPagination((prev) => ({ ...prev, page: 1 }));
          }}
        >
          Clear Filters
        </button>
      </div>

      {/* Payments Table */}
      <div className="payment-table-wrapper">
        <table className="payment-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>User</th>
              <th>Book</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {payments.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center">
                  No payments found
                </td>
              </tr>
            ) : (
              payments.map((payment) => (
                <tr key={payment._id}>
                  <td>{formatDate(payment.createdAt)}</td>
                  <td>
                    <strong>{payment.userId?.name}</strong>
                    <br />
                    <small>{payment.userId?.email}</small>
                  </td>
                  <td>{payment.bookId?.title}</td>
                  <td className="text-right">{formatCurrency(payment.totalAmount)}</td>
                  <td>
                    {payment.paymentMethod === 'credit_card' && '💳 Credit Card'}
                    {payment.paymentMethod === 'debit_card' && '🏦 Debit Card'}
                    {payment.paymentMethod === 'digital_wallet' && '📱 Digital Wallet'}
                    {payment.paymentMethod === 'cash' && '💵 Cash'}
                  </td>
                  <td>{getStatusBadge(payment.status)}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-info"
                      onClick={() => {
                        setSelectedPayment(payment);
                        setShowRefundModal(true);
                      }}
                    >
                      View
                    </button>
                    {payment.status === 'completed' && (
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleRefund(payment._id)}
                      >
                        Refund
                      </button>
                    )}
                  </td>
                </tr>
              ))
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

      {/* Detail Modal */}
      {showRefundModal && selectedPayment && (
        <div className="modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Payment Details</h2>
              <button className="close-btn" onClick={() => setShowRefundModal(false)}>
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="detail-group">
                <label>Transaction ID:</label>
                <p>{selectedPayment.transactionReference}</p>
              </div>
              <div className="detail-group">
                <label>User:</label>
                <p>
                  {selectedPayment.userId?.name} ({selectedPayment.userId?.email})
                </p>
              </div>
              <div className="detail-group">
                <label>Book:</label>
                <p>{selectedPayment.bookId?.title}</p>
              </div>
              <div className="detail-group">
                <label>Amount:</label>
                <p>{formatCurrency(selectedPayment.amount)}</p>
              </div>
              <div className="detail-group">
                <label>Fee:</label>
                <p>{formatCurrency(selectedPayment.fee)}</p>
              </div>
              <div className="detail-group">
                <label>Total:</label>
                <p className="font-bold">{formatCurrency(selectedPayment.totalAmount)}</p>
              </div>
              <div className="detail-group">
                <label>Payment Method:</label>
                <p>{selectedPayment.paymentMethod}</p>
              </div>
              <div className="detail-group">
                <label>Status:</label>
                <p>{getStatusBadge(selectedPayment.status)}</p>
              </div>
              <div className="detail-group">
                <label>Date:</label>
                <p>{formatDate(selectedPayment.createdAt)}</p>
              </div>
              {selectedPayment.status === 'completed' && (
                <div className="detail-group">
                  <button
                    className="btn btn-danger w-full"
                    onClick={() => handleRefund(selectedPayment._id)}
                  >
                    Process Refund
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentHistory;
