import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css'; // on réutilise le même CSS

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }
    setLoading(true);
    try {
      await register(name, email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Erreur lors de l\'inscription');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-split">
      {/* Partie gauche - Formulaire d'inscription */}
      <div className="login-left">
        <div className="login-card">
          <div className="logo">
            <i className="fas fa-chart-line"></i>
            <span>SmartBudget</span>
          </div>
          <h2>Inscription</h2>
          <p className="subtitle">Créez votre compte gratuitement</p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <i className="fas fa-user"></i>
              <input
                type="text"
                placeholder="Nom complet"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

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

            <div className="input-group">
              <i className="fas fa-check-circle"></i>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Confirmer le mot de passe"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? <i className="fas fa-spinner fa-spin"></i> : 'S\'inscrire'}
            </button>
          </form>

          <div className="register-link">
            Déjà un compte ? <Link to="/login">Connectez-vous</Link>
          </div>
        </div>
      </div>

      {/* Partie droite - Aperçu du dashboard (identique à Login) */}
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
            <i className="fas fa-chart-line"></i> Gérez vos finances simplement
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;