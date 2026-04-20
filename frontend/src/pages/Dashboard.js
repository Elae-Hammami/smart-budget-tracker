import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Line, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import Spinner from '../components/Spinner';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/transactions/dashboard');
        setStats(res.data);
      } catch (err) {
        setError('Erreur lors du chargement des statistiques');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <Spinner />;
  if (error) return <div className="alert alert-danger">{error}</div>;

  const pieData = {
    labels: Object.keys(stats.depensesParCategorie),
    datasets: [{
      data: Object.values(stats.depensesParCategorie),
      backgroundColor: ['#3498db', '#e74c3c', '#f39c12', '#27ae60', '#9b59b6', '#1abc9c'],
      borderWidth: 0,
    }]
  };

  const lineData = {
    labels: stats.evolution.map(e => e.month),
    datasets: [
      {
        label: 'Revenus',
        data: stats.evolution.map(e => e.revenus),
        borderColor: '#27ae60',
        backgroundColor: 'rgba(39, 174, 96, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#27ae60',
      },
      {
        label: 'Dépenses',
        data: stats.evolution.map(e => e.depenses),
        borderColor: '#e74c3c',
        backgroundColor: 'rgba(231, 76, 60, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#e74c3c',
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' },
      tooltip: { mode: 'index', intersect: false }
    },
    scales: {
      y: { beginAtZero: true, grid: { color: '#e0e0e0' } }
    }
  };

  return (
    <div className="fade-in">
      <h2 className="mb-4">
        <i className="fas fa-chart-line me-2" style={{ color: '#3498db' }}></i>
        Tableau de bord
      </h2>
      <div className="row mb-4">
        <div className="col-md-4 mb-3">
          <div className="stat-card revenus">
            <p><i className="fas fa-arrow-up me-1"></i> Revenus totaux</p>
            <h3>{stats.totalRevenus.toFixed(2)} €</h3>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="stat-card depenses">
            <p><i className="fas fa-arrow-down me-1"></i> Dépenses totales</p>
            <h3>{stats.totalDepenses.toFixed(2)} €</h3>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="stat-card solde">
            <p><i className="fas fa-wallet me-1"></i> Solde actuel</p>
            <h3 className={stats.solde >= 0 ? 'text-success' : 'text-danger'}>{stats.solde.toFixed(2)} €</h3>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-lg-6 mb-4">
          <div className="card-modern h-100">
            <div className="card-header-modern">
              <i className="fas fa-chart-pie me-2"></i> RÉPARTITION DES DÉPENSES
            </div>
            <div className="p-4">
              {Object.keys(stats.depensesParCategorie).length === 0 ? (
                <p className="text-muted text-center">Aucune dépense enregistrée</p>
              ) : (
                <Pie data={pieData} options={{ responsive: true, maintainAspectRatio: true }} />
              )}
            </div>
          </div>
        </div>
        <div className="col-lg-6 mb-4">
          <div className="card-modern h-100">
            <div className="card-header-modern">
              <i className="fas fa-chart-line me-2"></i> ÉVOLUTION MENSUELLE
            </div>
            <div className="p-4">
              {stats.evolution.length === 0 ? (
                <p className="text-muted text-center">Aucune donnée disponible</p>
              ) : (
                <Line data={lineData} options={options} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;