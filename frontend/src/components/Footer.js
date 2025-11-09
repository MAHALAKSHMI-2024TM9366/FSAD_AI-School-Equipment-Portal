import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer mt-5">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center">
            <div className="footer-content">
              <h5 className="assignment-title">
                <i className="fas fa-graduation-cap me-2"></i>
                BITS PILANI Assignment FSD
              </h5>
              <div className="project-info">
                <p className="project-label">Project Made by:</p>
                <div className="team-members">
                  <span className="team-member">Manan Parmar</span>
                  <span className="team-member">Mahalaxmi</span>
                  <span className="team-member">Surekha</span>
                  <span className="team-member">Akansha</span>
                </div>
              </div>
              <div className="footer-divider"></div>
              <p className="copyright">
                <i className="fas fa-code me-1"></i>
                Full Stack Application Development © {new Date().getFullYear()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
