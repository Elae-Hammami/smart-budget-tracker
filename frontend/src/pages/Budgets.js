import React, { useState } from 'react';
import api from '../services/api';
import { useBudgetData } from '../hooks/useBudgetData';
import BudgetSummary from '../components/BudgetSummary';
import BudgetCard from '../components/BudgetCard';
import BudgetChart from '../components/BudgetChart';
import MonthSelector from '../components/MonthSelector';
import AddBudgetForm from '../components/AddBudgetForm';
import FloatingButton from '../components/FloatingButton';
import Spinner from '../components/Spinner';
import './Budgets.css';

const Budgets = () => {
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));
  const [showForm, setShowForm] = useState(false);
  const [adding, setAdding] = useState(false);
  
  const {
    budgets,
    expensesByCategory,
    totalRevenus,
    totalDepenses,
    loading,
    error,
    refetch
  } = useBudgetData(selectedMonth);

  // Ajouter un budget
  const handleAddBudget = async (newBudget) => {
    setAdding(true);
    try {
      await api.post('/budgets', newBudget);
      refetch();
      setShowForm(false);
    } catch (err) {
      alert('Erreur lors de l’ajout du budget');
    } finally {
      setAdding(false);
    }
  };

  // Supprimer un budget
  const handleDeleteBudget = async (id) => {
    if (window.confirm('Supprimer ce budget ?')) {
      try {
        await api.delete(`/budgets/${id}`);
        refetch();
      } catch (err) {
        alert('Erreur lors de la suppression');
      }
    }
  };

  // Mettre à jour un budget (après modification)
  const handleUpdateBudget = () => {
    refetch();
  };

  // Recharger après ajout de dépense rapide
  const handleRefresh = () => {
    refetch();
  };

  if (loading) return <Spinner />;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="budgets-page">
      <div className="page-header">
        <h1><i className="fas fa-chart-pie"></i> Budgets mensuels</h1>
        <MonthSelector selectedMonth={selectedMonth} onMonthChange={setSelectedMonth} />
      </div>

      
     <BudgetSummary
  totalRevenus={totalRevenus}
  totalDepenses={totalDepenses}
/>

      {/* Grille des cartes budget */}
      <div className="budgets-grid">
        {budgets.length === 0 ? (
          <div className="empty-state">
            <i className="fas fa-folder-open"></i>
            <p>Aucun budget pour ce mois. Cliquez sur + pour en ajouter.</p>
          </div>
        ) : (
          budgets.map(budget => (
            <BudgetCard
              key={budget._id}
              budget={budget}
              spent={expensesByCategory[budget.category] || 0}
              onDelete={handleDeleteBudget}
              onUpdate={handleUpdateBudget}
              onRefresh={handleRefresh}
            />
          ))
        )}
      </div>

      {/* Graphique des dépenses */}
      <BudgetChart expensesByCategory={expensesByCategory} />

      {/* Modal d'ajout de budget */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowForm(false)}>×</button>
            <AddBudgetForm onAdd={handleAddBudget} loading={adding} />
          </div>
        </div>
      )}

      {/* Bouton flottant pour ajouter un budget */}
      <FloatingButton onClick={() => setShowForm(true)} />
    </div>
  );
};

export default Budgets;