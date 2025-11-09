import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { requestsAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { RequestCard } from '../components/AnimatedCard';
import EquipmentIcons from '../components/EquipmentIcons';

const Requests = () => {
  const { user, isStaff } = useAuth();
  const [requests, setRequests] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => {
    fetchRequests();
  }, []);

  useEffect(() => {
    filterRequests();
  }, [requests, statusFilter]);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const data = await requestsAPI.getAll();
      setRequests(data);
    } catch (err) {
      setError('Failed to load requests');
      console.error('Requests fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterRequests = () => {
    let filtered = requests;
    
    if (statusFilter) {
      filtered = filtered.filter(request => request.status === statusFilter);
    }
    
    // If not staff, only show user's own requests
    if (!isStaff()) {
      filtered = filtered.filter(request => request.userId === user.id);
    }
    
    setFilteredRequests(filtered);
  };

  const handleApprove = async (requestId) => {
    setActionLoading(requestId);
    try {
      await requestsAPI.approve(requestId);
      setRequests(requests.map(req => 
        req.id === requestId ? { ...req, status: 'approved' } : req
      ));
    } catch (err) {
      alert('Failed to approve request: ' + err.message);
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (requestId) => {
    setActionLoading(requestId);
    try {
      await requestsAPI.reject(requestId);
      setRequests(requests.map(req => 
        req.id === requestId ? { ...req, status: 'rejected' } : req
      ));
    } catch (err) {
      alert('Failed to reject request: ' + err.message);
    } finally {
      setActionLoading(null);
    }
  };

  const handleMarkReturned = async (requestId) => {
    setActionLoading(requestId);
    try {
      await requestsAPI.markReturned(requestId);
      setRequests(requests.map(req => 
        req.id === requestId ? { ...req, status: 'returned' } : req
      ));
    } catch (err) {
      alert('Failed to mark as returned: ' + err.message);
    } finally {
      setActionLoading(null);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'bg-warning text-dark',
      approved: 'bg-success',
      rejected: 'bg-danger',
      returned: 'bg-secondary'
    };
    return badges[status] || 'bg-secondary';
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: 'fas fa-clock',
      approved: 'fas fa-check-circle',
      rejected: 'fas fa-times-circle',
      returned: 'fas fa-undo'
    };
    return icons[status] || 'fas fa-question-circle';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const isOverdue = (dueDate, status) => {
    return status === 'approved' && new Date(dueDate) < new Date();
  };

  if (loading) {
    return <LoadingSpinner message="Loading requests..." />;
  }

  return (
    <div className="main-content">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">
            {isStaff() ? 'All Requests' : 'My Requests'}
          </h1>
          <p className="text-muted">
            {isStaff() 
              ? 'Manage equipment borrowing requests' 
              : 'Track your equipment borrowing requests'
            }
          </p>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger mb-4">
          <i className="fas fa-exclamation-circle me-2"></i>
          {error}
        </div>
      )}

      {/* Filters */}
      <div className="card mb-4">
        <div className="card-body">
          <div className="row">
            <div className="col-md-4">
              <label htmlFor="status" className="form-label">Filter by Status</label>
              <select
                className="form-select"
                id="status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="returned">Returned</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Requests List */}
      {filteredRequests.length > 0 ? (
        <div className="row">
          {filteredRequests.map((request) => (
            <div key={request.id} className="col-12 mb-3">
              <div className={`card ${isOverdue(request.expectedReturnDate, request.status) ? 'border-danger' : ''}`}>
                <div className="card-body">
                  <div className="row align-items-center">
                    <div className="col-md-8">
                      <div className="d-flex align-items-center mb-2">
                        <h5 className="card-title mb-0 me-3">{request.equipmentName}</h5>
                        <span className={`badge ${getStatusBadge(request.status)} me-2`}>
                          <i className={`${getStatusIcon(request.status)} me-1`}></i>
                          {request.status}
                        </span>
                        {isOverdue(request.expectedReturnDate, request.status) && (
                          <span className="badge bg-danger">
                            <i className="fas fa-exclamation-triangle me-1"></i>
                            Overdue
                          </span>
                        )}
                      </div>
                      
                      <div className="row text-muted small">
                        <div className="col-sm-6">
                          <p className="mb-1">
                            <i className="fas fa-user me-1"></i>
                            <strong>Requestor:</strong> {request.userName}
                          </p>
                          <p className="mb-1">
                            <i className="fas fa-calendar me-1"></i>
                            <strong>Requested:</strong> {formatDate(request.requestedAt)}
                          </p>
                        </div>
                        <div className="col-sm-6">
                          <p className="mb-1">
                            <i className="fas fa-calendar-check me-1"></i>
                            <strong>Expected Return:</strong> {formatDate(request.expectedReturnDate)}
                          </p>
                          {request.approvedAt && (
                            <p className="mb-1">
                              <i className="fas fa-check me-1"></i>
                              <strong>Approved:</strong> {formatDate(request.approvedAt)}
                            </p>
                          )}
                        </div>
                      </div>
                      
                      {request.purpose && (
                        <div className="mt-2">
                          <strong>Purpose:</strong>
                          <p className="mb-0 text-muted small">{request.purpose}</p>
                        </div>
                      )}
                    </div>
                    
                    <div className="col-md-4">
                      <div className="d-flex flex-column gap-2">
                        {isStaff() && request.status === 'pending' && (
                          <>
                            <button
                              className="btn btn-success btn-sm"
                              onClick={() => handleApprove(request.id)}
                              disabled={actionLoading === request.id}
                            >
                              {actionLoading === request.id ? (
                                <span className="spinner-border spinner-border-sm me-1"></span>
                              ) : (
                                <i className="fas fa-check me-1"></i>
                              )}
                              Approve
                            </button>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => handleReject(request.id)}
                              disabled={actionLoading === request.id}
                            >
                              {actionLoading === request.id ? (
                                <span className="spinner-border spinner-border-sm me-1"></span>
                              ) : (
                                <i className="fas fa-times me-1"></i>
                              )}
                              Reject
                            </button>
                          </>
                        )}
                        
                        {isStaff() && request.status === 'approved' && (
                          <button
                            className="btn btn-warning btn-sm"
                            onClick={() => handleMarkReturned(request.id)}
                            disabled={actionLoading === request.id}
                          >
                            {actionLoading === request.id ? (
                              <span className="spinner-border spinner-border-sm me-1"></span>
                            ) : (
                              <i className="fas fa-undo me-1"></i>
                            )}
                            Mark Returned
                          </button>
                        )}
                        
                        {request.status === 'pending' && (
                          <small className="text-muted">
                            <i className="fas fa-info-circle me-1"></i>
                            Awaiting approval
                          </small>
                        )}
                        
                        {request.status === 'approved' && (
                          <small className="text-success">
                            <i className="fas fa-check-circle me-1"></i>
                            Ready for pickup
                          </small>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-5">
          <i className="fas fa-clipboard-list fa-3x text-muted mb-3"></i>
          <h5>No requests found</h5>
          <p className="text-muted">
            {statusFilter 
              ? 'No requests match the selected filter.'
              : isStaff() 
                ? 'No borrowing requests have been submitted yet.'
                : 'You haven\'t made any equipment requests yet.'
            }
          </p>
          {!isStaff() && (
            <a href="/equipment" className="btn btn-primary">
              <i className="fas fa-plus me-2"></i>
              Request Equipment
            </a>
          )}
        </div>
      )}
    </div>
  );
};

export default Requests;
