import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="navbar navbar-modern navbar-expand-lg sticky-top">
      <div className="container">
        <Link className="navbar-brand" to="/dashboard">
          <i className="fas fa-chart-line me-2"></i>SmartBudget
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/dashboard">
                <i className="fas fa-tachometer-alt me-1"></i> Dashboard
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/transactions">
                <i className="fas fa-exchange-alt me-1"></i> Transactions
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/budgets">
                <i className="fas fa-chart-pie me-1"></i> Budgets
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/advice">
                <i className="fas fa-lightbulb me-1"></i> Conseils
              </Link>
            </li>
          </ul>
          <button className="btn btn-outline-light btn-modern" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt me-1"></i> Déconnexion
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;