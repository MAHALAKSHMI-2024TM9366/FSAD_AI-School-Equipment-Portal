import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { analyticsAPI, requestsAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { StatsCard, RequestCard } from '../components/AnimatedCard';
import EquipmentIcons from '../components/EquipmentIcons';
import Recommendations from '../components/Recommendations';
import ChatSupport from '../components/ChatSupport';

const Dashboard = () => {
  const { user, isAdmin, isStaff, isStudent } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [recentRequests, setRecentRequests] = useState([]);
  const [overdueItems, setOverdueItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [analytics, requests, overdue] = await Promise.all([
          analyticsAPI.getDashboard().catch(() => ({
            totalEquipment: 0,
            totalRequests: 0,
            activeLoans: 0,
            overdueCount: 0,
            availableEquipment: 0,
            pendingApprovals: 0
          })),
          requestsAPI.getAll().catch(() => []),
          analyticsAPI.getOverdue().catch(() => [])
        ]);

        setDashboardData(analytics);
        setRecentRequests(requests.slice(0, 5)); // Show only recent 5
        setOverdueItems(overdue.slice(0, 3)); // Show only top 3 overdue
      } catch (err) {
        setError('Failed to load dashboard data');
        console.error('Dashboard error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'bg-warning',
      approved: 'bg-success',
      rejected: 'bg-danger',
      returned: 'bg-secondary'
    };
    return badges[status] || 'bg-secondary';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  if (loading) {
    return <LoadingSpinner message="Loading dashboard..." />;
  }

  return (
    <div className="main-content">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">
            Welcome back, {user?.name || user?.username}!
          </h1>
          <p className="text-muted">Here's what's happening with school equipment today.</p>
        </div>
      </div>

      {error && (
        <div className="alert alert-warning mb-4">
          <i className="fas fa-exclamation-triangle me-2"></i>
          {error}
        </div>
      )}

      {/* Stats Cards */}
      <div className="row mb-4">
        {isStaff() && (
          <>
            <div className="col-md-3 mb-3">
              <StatsCard
                icon="fas fa-tools"
                title="Total Equipment"
                value={dashboardData?.totalEquipment || 0}
                color="primary"
                delay={100}
              />
            </div>
            <div className="col-md-3 mb-3">
              <StatsCard
                icon="fas fa-check-circle"
                title="Available"
                value={dashboardData?.availableEquipment || 0}
                color="success"
                delay={200}
              />
            </div>
            <div className="col-md-3 mb-3">
              <StatsCard
                icon="fas fa-clock"
                title="Pending Approval"
                value={dashboardData?.pendingApprovals || 0}
                color="warning"
                delay={300}
              />
            </div>
          </>
        )}
        {/* Chat Support (students only) */}
        {isStudent() && (
          <div className="col-md-4 mb-4">
            <ChatSupport />
          </div>
        )}
        {dashboardData?.overdueCount > 0 && (
          <div className="col-md-3 mb-3">
            <StatsCard
              icon="fas fa-exclamation-triangle"
              title="Overdue Items"
              value={dashboardData.overdueCount}
              color="danger"
              delay={500}
            />
          </div>
        )}
      </div>

      <div className="row">
        {/* Quick Actions */}
        <div className="col-md-4 mb-4">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">
                <i className="fas fa-bolt me-2"></i>
                Quick Actions
              </h5>
            </div>
            <div className="card-body">
              <div className="d-grid gap-2">
                <Link to="/equipment" className="btn btn-primary">
                  <i className="fas fa-search me-2"></i>
                  Browse Equipment
                </Link>
                <Link to="/requests" className="btn btn-outline-primary">
                  <i className="fas fa-clipboard-list me-2"></i>
                  {isStaff() ? 'Manage Requests' : 'My Requests'}
                </Link>
                {isAdmin() && (
                  <Link to="/admin" className="btn btn-outline-warning">
                    <i className="fas fa-cogs me-2"></i>
                    Admin Panel
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Requests */}
        <div className="col-md-4 mb-4">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">
                <i className="fas fa-history me-2"></i>
                Recent Requests
              </h5>
              <Link to="/requests" className="btn btn-sm btn-outline-primary">View All</Link>
            </div>
            <div className="card-body">
              {recentRequests.length > 0 ? (
                <div className="list-group list-group-flush">
                  {recentRequests.map((request) => (
                    <div key={request.id} className="list-group-item px-0">
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <h6 className="mb-1">{request.equipmentName}</h6>
                          <p className="mb-1 small text-muted">
                            {isStaff() ? `By: ${request.userName}` : `Requested on: ${formatDate(request.requestedAt)}`}
                          </p>
                        </div>
                        <span className={`badge ${getStatusBadge(request.status)}`}>
                          {request.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted text-center">No recent requests</p>
              )}
            </div>
          </div>
        </div>

        {/* Overdue Items Alert */}
        <div className="col-md-4 mb-4">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">
                <i className="fas fa-exclamation-triangle text-danger me-2"></i>
                Overdue Items
              </h5>
            </div>
            <div className="card-body">
              {overdueItems.length > 0 ? (
                <div className="list-group list-group-flush">
                  {overdueItems.map((item) => (
                    <div key={item.id} className="list-group-item px-0 overdue-alert">
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <h6 className="mb-1">{item.equipmentName}</h6>
                          <p className="mb-1 small text-muted">
                            Due: {formatDate(item.dueDate)}
                          </p>
                          {isStaff() && (
                            <p className="mb-0 small text-muted">
                              Borrowed by: {item.userName}
                            </p>
                          )}
                        </div>
                        <span className="badge bg-danger">
                          {Math.ceil((new Date() - new Date(item.dueDate)) / (1000 * 60 * 60 * 24))} days
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center text-success">
                  <i className="fas fa-check-circle fa-3x mb-2"></i>
                  <p className="mb-0">No overdue items!</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recommendations (staff only) */}
        {isStaff() && (
          <div className="col-md-4 mb-4">
            <Recommendations limit={5} />
          </div>
        )}

        
      </div>
    </div>
  );
};

export default Dashboard;
