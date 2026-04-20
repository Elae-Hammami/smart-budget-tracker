import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Email ou mot de passe incorrect');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-split">
      {/* Partie gauche - Formulaire */}
      <div className="login-left">
        <div className="login-card">
          <div className="logo">
            <i className="fas fa-chart-line"></i>
            <span>SmartBudget</span>
          </div>
          <h2>Connexion</h2>
          <p className="subtitle">Accédez à votre tableau de bord</p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <i className="fas fa-envelope"></i>
              <input
                type="email"
                placeholder="Adresse email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <i className="fas fa-lock"></i>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              </button>
            </div>

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? <i className="fas fa-spinner fa-spin"></i> : 'Se connecter'}
            </button>
          </form>

          <div className="register-link">
            Pas encore de compte ? <Link to="/register">Inscrivez-vous</Link>
          </div>
        </div>
      </div>

      {/* Partie droite - Aperçu du dashboard */}
      <div className="login-right">
        <div className="dashboard-preview">
          <h3>Aperçu de votre espace</h3>
          <div className="preview-cards">
            <div className="preview-card">
              <i className="fas fa-wallet"></i>
              <div>
                <span>Solde total</span>
                <strong>12 450 €</strong>
              </div>
            </div>
            <div className="preview-card">
              <i className="fas fa-arrow-up"></i>
              <div>
                <span>Revenus</span>
                <strong>8 200 €</strong>
              </div>
            </div>
            <div className="preview-card">
              <i className="fas fa-arrow-down"></i>
              <div>
                <span>Dépenses</span>
                <strong>3 750 €</strong>
              </div>
            </div>
          </div>

          <div className="preview-chart">
            <div className="chart-bar" style={{ width: '70%' }}>Alimentation</div>
            <div className="chart-bar" style={{ width: '45%' }}>Transport</div>
            <div className="chart-bar" style={{ width: '60%' }}>Loyer</div>
            <div className="chart-bar" style={{ width: '30%' }}>Loisirs</div>
          </div>

          <div className="preview-footer">
            <i className="fas fa-chart-line"></i> Suivez vos finances en temps réel
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;