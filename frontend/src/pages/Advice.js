import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Spinner from '../components/Spinner';

const Advice = () => {
  const [advice, setAdvice] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAdvice = async () => {
      try {
        const res = await api.get('/advice');
        setAdvice(res.data.advice);
      } catch (err) {
        setError('Impossible de charger les conseils');
      } finally {
        setLoading(false);
      }
    };
    fetchAdvice();
  }, []);

  if (loading) return <Spinner />;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="fade-in">
      <h2 className="mb-4">
        <i className="fas fa-lightbulb me-2" style={{ color: '#f39c12' }}></i>
        Conseils personnalisés
      </h2>
      <div className="card-modern">
        <div className="card-header-modern">
          <i className="fas fa-robot me-2"></i> Analyse intelligente
        </div>
        <div className="p-4">
          {advice.length === 0 ? (
            <div className="text-center p-5">
              <i className="fas fa-smile-wink fa-3x text-muted mb-3"></i>
              <p>Vous n'avez pas encore assez de données pour des conseils.</p>
            </div>
          ) : (
            <div className="list-group">
              {advice.map((item, idx) => (
                <div key={idx} className="transaction-item d-flex align-items-center">
                  <i className="fas fa-info-circle me-3 fs-4" style={{ color: '#3498db' }}></i>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Advice;