import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import EquipmentIcons from '../components/EquipmentIcons';

const Login = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!formData.username || !formData.password) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    try {
      const result = await login(formData.username, formData.password);
      if (result.success) {
        navigate('/dashboard');
      } else {
        setError(result.error || 'Login failed');
      }
    } catch (err) {
      setError(err.message || 'An error occurred during login');
    }

    setLoading(false);
  };

  return (
    <div className="school-login-container">
      {/* Animated Background Elements */}
      <div className="school-background">
        <div className="floating-equipment">
          <div className="equipment-item" style={{ animationDelay: '0s' }}>
            <EquipmentIcons category="Laptop" size="2x" color="#4CAF50" />
          </div>
          <div className="equipment-item" style={{ animationDelay: '2s' }}>
            <EquipmentIcons category="Camera" size="2x" color="#FF5722" />
          </div>
          <div className="equipment-item" style={{ animationDelay: '4s' }}>
            <EquipmentIcons category="Projector" size="2x" color="#2196F3" />
          </div>
          <div className="equipment-item" style={{ animationDelay: '1s' }}>
            <EquipmentIcons category="Science Equipment" size="2x" color="#9C27B0" />
          </div>
          <div className="equipment-item" style={{ animationDelay: '3s' }}>
            <EquipmentIcons category="Sports Equipment" size="2x" color="#FF9800" />
          </div>
          <div className="equipment-item" style={{ animationDelay: '5s' }}>
            <EquipmentIcons category="Audio Equipment" size="2x" color="#607D8B" />
          </div>
        </div>

        {/* Animated School Buildings */}
        <div className="school-buildings">
          <div className="building building-1">
            <i className="fas fa-school"></i>
          </div>
          <div className="building building-2">
            <i className="fas fa-building"></i>
          </div>
        </div>

        {/* Animated Children Silhouettes */}
        <div className="children-silhouettes">
          <div className="child child-1">
            <i className="fas fa-child"></i>
          </div>
          <div className="child child-2">
            <i className="fas fa-child"></i>
          </div>
          <div className="child child-3">
            <i className="fas fa-child"></i>
          </div>
        </div>

        {/* Animated Clouds */}
        <div className="clouds">
          <div className="cloud cloud-1">☁️</div>
          <div className="cloud cloud-2">☁️</div>
          <div className="cloud cloud-3">☁️</div>
        </div>
      </div>

      <div className="container">
        <div className="row min-vh-100 align-items-center justify-content-center">
          <div className="col-lg-5 col-md-7 col-sm-9">
            <div className="login-card">
              <div className="login-header">
                <div className="school-logo-container">
                  <div className="logo-circle">
                    <i className="fas fa-graduation-cap"></i>
                  </div>
                  <div className="logo-rings">
                    <div className="ring ring-1"></div>
                    <div className="ring ring-2"></div>
                    <div className="ring ring-3"></div>
                  </div>
                </div>
                <h1 className="school-title">
                  🏫 School Equipment Portal
                </h1>
                <h2 className="login-title">Equipment Portal</h2>
                <p className="login-subtitle">
                  <i className="fas fa-star"></i>
                  Welcome to your learning adventure!
                  <i className="fas fa-star"></i>
                </p>
              </div>

              {error && (
                <div className="error-alert">
                  <i className="fas fa-exclamation-triangle"></i>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="login-form">
                <div className="input-group-animated">
                  <div className="input-icon">
                    <i className="fas fa-user"></i>
                  </div>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Username or Email"
                    required
                    className="animated-input"
                  />
                  <label htmlFor="username" className="animated-label">
                    Username or Email
                  </label>
                </div>

                <div className="input-group-animated">
                  <div className="input-icon">
                    <i className="fas fa-lock"></i>
                  </div>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Password"
                    required
                    className="animated-input"
                  />
                  <label htmlFor="password" className="animated-label">
                    Password
                  </label>
                </div>

                <button
                  type="submit"
                  className="login-button"
                  disabled={loading}
                >
                  {loading ? (
                    <div className="loading-content">
                      <div className="loading-spinner"></div>
                      <span>Opening Portal...</span>
                    </div>
                  ) : (
                    <div className="button-content">
                      <i className="fas fa-rocket"></i>
                      <span>Enter Portal</span>
                      <div className="button-ripple"></div>
                    </div>
                  )}
                </button>
              </form>

              <div className="login-footer">
                <div className="register-link">
                  <p>
                    New to our school?{' '}
                    <Link to="/register" className="animated-link">
                      <i className="fas fa-user-plus"></i>
                      Join our community
                    </Link>
                  </p>
                </div>

                <div className="demo-accounts">
                  <div className="demo-title">
                    <i className="fas fa-key"></i>
                    Try Demo Accounts:
                  </div>
                  <div className="demo-list">
                    <div className="demo-item">
                      <span className="demo-role admin">👨‍💼 Admin</span>
                      <span className="demo-creds">admin / password</span>
                    </div>
                    <div className="demo-item">
                      <span className="demo-role teacher">👩‍🏫 Teacher</span>
                      <span className="demo-creds">teacher1 / password</span>
                    </div>
                    <div className="demo-item">
                      <span className="demo-role student">👨‍🎓 Student</span>
                      <span className="demo-creds">student1 / password</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .school-login-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          position: relative;
          overflow: hidden;
          font-family: 'Poppins', sans-serif;
        }

        .school-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        /* Floating Equipment Animation */
        .floating-equipment {
          position: absolute;
          width: 100%;
          height: 100%;
        }

        .equipment-item {
          position: absolute;
          animation: floatEquipment 8s ease-in-out infinite;
          opacity: 0.3;
        }

        .equipment-item:nth-child(1) { top: 10%; left: 10%; }
        .equipment-item:nth-child(2) { top: 20%; right: 15%; }
        .equipment-item:nth-child(3) { top: 60%; left: 5%; }
        .equipment-item:nth-child(4) { bottom: 20%; right: 10%; }
        .equipment-item:nth-child(5) { bottom: 30%; left: 20%; }
        .equipment-item:nth-child(6) { top: 40%; right: 5%; }

        @keyframes floatEquipment {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-20px) rotate(5deg); }
          50% { transform: translateY(-10px) rotate(0deg); }
          75% { transform: translateY(-15px) rotate(-5deg); }
        }

        /* School Buildings */
        .school-buildings {
          position: absolute;
          bottom: 0;
          width: 100%;
          height: 200px;
        }

        .building {
          position: absolute;
          bottom: 0;
          font-size: 4rem;
          color: rgba(255, 255, 255, 0.2);
          animation: buildingGlow 3s ease-in-out infinite alternate;
        }

        .building-1 { left: 10%; }
        .building-2 { right: 15%; animation-delay: 1.5s; }

        @keyframes buildingGlow {
          from { opacity: 0.2; transform: scale(1); }
          to { opacity: 0.4; transform: scale(1.05); }
        }

        /* Children Silhouettes */
        .children-silhouettes {
          position: absolute;
          bottom: 10%;
          width: 100%;
        }

        .child {
          position: absolute;
          font-size: 2rem;
          color: rgba(255, 255, 255, 0.3);
          animation: childrenPlay 4s ease-in-out infinite;
        }

        .child-1 { left: 25%; animation-delay: 0s; }
        .child-2 { left: 45%; animation-delay: 1s; }
        .child-3 { right: 25%; animation-delay: 2s; }

        @keyframes childrenPlay {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(10deg); }
        }

        /* Clouds */
        .clouds {
          position: absolute;
          top: 0;
          width: 100%;
          height: 100%;
        }

        .cloud {
          position: absolute;
          font-size: 2rem;
          animation: cloudDrift 15s linear infinite;
          opacity: 0.6;
        }

        .cloud-1 { top: 10%; animation-duration: 20s; }
        .cloud-2 { top: 25%; animation-duration: 25s; animation-delay: -5s; }
        .cloud-3 { top: 15%; animation-duration: 18s; animation-delay: -10s; }

        @keyframes cloudDrift {
          from { transform: translateX(-100px); }
          to { transform: translateX(calc(100vw + 100px)); }
        }

        /* Login Card */
        .login-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border-radius: 20px;
          padding: 3rem;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.3);
          animation: cardSlideUp 1s ease-out;
          position: relative;
          overflow: hidden;
        }

        .login-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #FF6B6B, #4ECDC4, #45B7D1, #96CEB4, #FECA57);
          animation: rainbowShift 3s ease-in-out infinite;
        }

        @keyframes cardSlideUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes rainbowShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        /* Header */
        .login-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .school-logo-container {
          position: relative;
          display: inline-block;
          margin-bottom: 1.5rem;
        }

        .logo-circle {
          width: 80px;
          height: 80px;
          background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          color: white;
          animation: logoFloat 3s ease-in-out infinite;
          position: relative;
          z-index: 2;
        }

        .logo-rings {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .ring {
          position: absolute;
          border: 2px solid;
          border-radius: 50%;
          animation: ringPulse 2s ease-in-out infinite;
        }

        .ring-1 {
          width: 100px;
          height: 100px;
          border-color: rgba(255, 107, 107, 0.3);
          top: -10px;
          left: -10px;
        }

        .ring-2 {
          width: 120px;
          height: 120px;
          border-color: rgba(78, 205, 196, 0.2);
          top: -20px;
          left: -20px;
          animation-delay: 0.5s;
        }

        .ring-3 {
          width: 140px;
          height: 140px;
          border-color: rgba(69, 183, 209, 0.1);
          top: -30px;
          left: -30px;
          animation-delay: 1s;
        }

        @keyframes logoFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        @keyframes ringPulse {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.1); opacity: 0.3; }
        }

        .school-title {
          font-size: 1.8rem;
          font-weight: 700;
          color: #333;
          margin-bottom: 0.5rem;
          text-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .login-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: #555;
          margin-bottom: 0.5rem;
        }

        .login-subtitle {
          color: #666;
          font-size: 0.95rem;
          animation: subtitleGlow 2s ease-in-out infinite alternate;
        }

        @keyframes subtitleGlow {
          from { color: #666; }
          to { color: #4ECDC4; }
        }

        /* Error Alert */
        .error-alert {
          background: linear-gradient(45deg, #FF6B6B, #FF8E8E);
          color: white;
          padding: 1rem;
          border-radius: 10px;
          margin-bottom: 1.5rem;
          animation: errorShake 0.5s ease-in-out;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        @keyframes errorShake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }

        /* Form Styles */
        .login-form {
          margin-bottom: 2rem;
        }

        .input-group-animated {
          position: relative;
          margin-bottom: 1.5rem;
        }

        .input-icon {
          position: absolute;
          left: 15px;
          top: 50%;
          transform: translateY(-50%);
          color: #999;
          z-index: 2;
          transition: color 0.3s ease;
        }

        .animated-input {
          width: 100%;
          padding: 1rem 1rem 1rem 3rem;
          border: 2px solid #e0e0e0;
          border-radius: 15px;
          font-size: 1rem;
          background: rgba(255, 255, 255, 0.9);
          transition: all 0.3s ease;
          outline: none;
        }

        .animated-input:focus {
          border-color: #4ECDC4;
          background: white;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(78, 205, 196, 0.2);
        }

        .animated-input:focus + .animated-label,
        .animated-input:not(:placeholder-shown) + .animated-label {
          transform: translateY(-35px) scale(0.8);
          color: #4ECDC4;
        }

        .animated-input:focus ~ .input-icon {
          color: #4ECDC4;
        }

        .animated-label {
          position: absolute;
          left: 3rem;
          top: 50%;
          transform: translateY(-50%);
          color: #999;
          pointer-events: none;
          transition: all 0.3s ease;
          background: white;
          padding: 0 5px;
        }

        /* Login Button */
        .login-button {
          width: 100%;
          padding: 1.2rem;
          border: none;
          border-radius: 15px;
          background: linear-gradient(45deg, #4ECDC4, #44A08D);
          color: white;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          margin-bottom: 1.5rem;
        }

        .login-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(68, 160, 141, 0.3);
        }

        .login-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .button-content {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          position: relative;
          z-index: 2;
        }

        .loading-content {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .loading-spinner {
          width: 20px;
          height: 20px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top: 2px solid white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .button-ripple {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          transform: translate(-50%, -50%);
          animation: ripple 2s ease-in-out infinite;
        }

        @keyframes ripple {
          0% { width: 0; height: 0; opacity: 1; }
          100% { width: 300px; height: 300px; opacity: 0; }
        }

        /* Footer */
        .login-footer {
          border-top: 1px solid #eee;
          padding-top: 1.5rem;
        }

        .register-link {
          text-align: center;
          margin-bottom: 1.5rem;
        }

        .animated-link {
          color: #4ECDC4;
          text-decoration: none;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s ease;
        }

        .animated-link:hover {
          color: #44A08D;
          transform: translateX(5px);
        }

        /* Demo Accounts */
        .demo-accounts {
          background: linear-gradient(45deg, #f8f9fa, #e9ecef);
          border-radius: 15px;
          padding: 1.5rem;
          border: 1px solid #dee2e6;
        }

        .demo-title {
          font-weight: 600;
          color: #495057;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          justify-content: center;
        }

        .demo-list {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }

        .demo-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.8rem;
          background: white;
          border-radius: 10px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          transition: transform 0.2s ease;
        }

        .demo-item:hover {
          transform: translateY(-2px);
        }

        .demo-role {
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .demo-role.admin { color: #dc3545; }
        .demo-role.teacher { color: #198754; }
        .demo-role.student { color: #0d6efd; }

        .demo-creds {
          font-family: monospace;
          background: #f8f9fa;
          padding: 0.3rem 0.6rem;
          border-radius: 5px;
          font-size: 0.85rem;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .login-card {
            padding: 2rem 1.5rem;
            margin: 1rem;
          }

          .school-title {
            font-size: 1.5rem;
          }

          .demo-list {
            gap: 0.6rem;
          }

          .demo-item {
            flex-direction: column;
            gap: 0.5rem;
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
};

export default Login;
