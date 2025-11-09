import React, { useState, useEffect } from 'react';
import './AnimatedCard.css';

const AnimatedCard = ({ 
  children, 
  className = '', 
  delay = 0,
  hover = true,
  gradient = false,
  glow = false,
  pulse = false,
  ...props 
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  const cardClasses = [
    'animated-card',
    className,
    isVisible ? 'fade-in' : '',
    hover ? 'hover-effect' : '',
    gradient ? 'gradient-bg' : '',
    glow ? 'glow-effect' : '',
    pulse ? 'pulse-animation' : ''
  ].filter(Boolean).join(' ');

  return (
    <div className={cardClasses} {...props}>
      {children}
    </div>
  );
};

// Specialized card components
export const StatsCard = ({ icon, title, value, color = 'primary', delay = 0 }) => (
  <AnimatedCard 
    className={`stats-card-enhanced bg-${color}`} 
    delay={delay}
    gradient={true}
    glow={true}
  >
    <div className="card-body text-white">
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <h3 className="stats-value counter-animation">{value}</h3>
          <p className="mb-0 stats-title">{title}</p>
        </div>
        <div className="stats-icon">
          <i className={`${icon} fa-3x`}></i>
        </div>
      </div>
    </div>
  </AnimatedCard>
);

export const EquipmentCard = ({ equipment, onClick, delay = 0 }) => (
  <AnimatedCard 
    className="equipment-card-enhanced cursor-pointer" 
    delay={delay}
    onClick={onClick}
  >
    <div className="card-body">
      <div className="equipment-header">
        <div className="equipment-icon-wrapper">
          <i className="fas fa-cogs fa-2x text-primary"></i>
        </div>
        <div className="equipment-status">
          <span className={`badge ${equipment.available ? 'bg-success' : 'bg-danger'}`}>
            {equipment.available ? 'Available' : 'In Use'}
          </span>
        </div>
      </div>
      <h5 className="card-title mt-3">{equipment.name}</h5>
      <p className="card-text text-muted">{equipment.category}</p>
      <div className="equipment-footer">
        <small className="text-muted">
          Condition: {equipment.condition}
        </small>
      </div>
    </div>
  </AnimatedCard>
);

export const RequestCard = ({ request, onAction, delay = 0 }) => (
  <AnimatedCard className="request-card-enhanced" delay={delay}>
    <div className="card-body">
      <div className="d-flex justify-content-between align-items-start mb-3">
        <div>
          <h6 className="card-title mb-1">{request.equipmentName}</h6>
          <p className="text-muted small mb-0">Requested by: {request.userName}</p>
        </div>
        <span className={`badge status-${request.status}`}>
          {request.status}
        </span>
      </div>
      <div className="request-dates">
        <p className="small mb-1">
          <i className="fas fa-calendar-alt me-2"></i>
          Requested: {new Date(request.requestedAt).toLocaleDateString()}
        </p>
        {request.requestedDueDate && (
          <p className="small mb-0">
            <i className="fas fa-calendar-check me-2"></i>
            Due: {new Date(request.requestedDueDate).toLocaleDateString()}
          </p>
        )}
      </div>
      {request.status === 'pending' && onAction && (
        <div className="request-actions mt-3">
          <button 
            className="btn btn-sm btn-success me-2"
            onClick={() => onAction('approve', request.id)}
          >
            <i className="fas fa-check me-1"></i>
            Approve
          </button>
          <button 
            className="btn btn-sm btn-danger"
            onClick={() => onAction('reject', request.id)}
          >
            <i className="fas fa-times me-1"></i>
            Reject
          </button>
        </div>
      )}
    </div>
  </AnimatedCard>
);

export default AnimatedCard;
