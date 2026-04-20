import React from 'react';

const BudgetSummary = ({ totalRevenus, totalDepenses }) => {
  const soldeTotal = totalRevenus - totalDepenses;

  return (
    <div className="summary-cards">
      <div className="summary-card">
        <span>💰 Solde total</span>
        <strong className={soldeTotal >= 0 ? 'text-success' : 'text-danger'}>{soldeTotal}€</strong>
        <small>Revenus - Dépenses</small>
      </div>
      <div className="summary-card">
        <span>📉 Dépenses totales</span>
        <strong>{totalDepenses}€</strong>
        <small>Dépenses du mois</small>
      </div>
    </div>
  );
};

export default BudgetSummary;