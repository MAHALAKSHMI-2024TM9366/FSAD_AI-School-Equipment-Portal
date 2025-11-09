import React, { useState, useEffect } from 'react';
import { aiAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './Recommendations.css';

const Recommendations = ({ limit = 5 }) => {
  const { isAuthenticated, isStaff } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRecommendations = async () => {
      if (!isAuthenticated() || !isStaff()) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const res = await aiAPI.getRecommendations(limit);
        setItems(res || []);
      } catch (err) {
        console.error('Recommendations error:', err);
        setError(err.message || 'Failed to load recommendations');
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [isAuthenticated, isStaff, limit]);

  if (!isAuthenticated() || !isStaff()) {
    return (
      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">Equipment Insights</h5>
        </div>
        <div className="card-body">
          <p className="text-muted">
            {!isAuthenticated() 
              ? "Sign in to see equipment insights."
              : "This feature is available for staff and administrators."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card recommendations-card">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Popular Equipment</h5>
      </div>
      <div className="card-body">
        {loading ? (
          <p className="text-muted">Loading recommendations...</p>
        ) : error ? (
          <div className="text-danger">{error}</div>
        ) : items.length === 0 ? (
          <p className="text-muted">No recommendations at the moment.</p>
        ) : (
          <div className="list-group list-group-flush">
            {items.map(({ equipment, score }) => (
              <div key={equipment.id} className="list-group-item recommendation-item">
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <h6 className="mb-1">{equipment.name}</h6>
                    <p className="mb-1 small text-muted">{equipment.category} • {equipment.condition}</p>
                    <p className="mb-0 small text-muted">{equipment.description}</p>
                  </div>
                  <div className="text-end">
                    <span className="badge bg-primary score-badge">{score}</span>
                    
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Recommendations;
