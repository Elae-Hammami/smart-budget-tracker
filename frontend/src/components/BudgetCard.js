import React, { useState } from 'react';
import ProgressBar from './ProgressBar';
import EditBudgetModal from './EditBudgetModal';

const categoryIcons = {
  Loyer: '🏠', Éducation: '🎓', Alimentation: '🍔', 'Bien-être': '🧘',
  Transport: '🚗', Shopping: '🛍️', Santé: '⚕️', Loisirs: '🎬',
  Assurances: '🛡️', Épargne: '💰', Autre: '📦'
};

const BudgetCard = ({ budget, spent, onDelete, onUpdate }) => {
  const [showEditModal, setShowEditModal] = useState(false);
  const { category, limitAmount } = budget;

  // Calcul correct du restant
  const remaining = limitAmount - spent;
  const percentage = limitAmount > 0 ? (spent / limitAmount) * 100 : 0;

  let alertMessage = '';
  if (percentage >= 100) alertMessage = '❌ Budget dépassé';
  else if (percentage >= 70) alertMessage = '⚠️ Tu approches de la limite';
  else alertMessage = '✅ Bonne gestion';

  const handleUpdate = (updatedBudget) => {
    onUpdate(updatedBudget);
  };

  return (
    <>
      <div className="budget-card">
        <div className="budget-card-header">
          <span className="category-icon">{categoryIcons[category] || '📌'}</span>
          <h3>{category}</h3>
          <div>
            <button className="edit-btn" onClick={() => setShowEditModal(true)}>✏️</button>
            <button className="delete-btn" onClick={() => onDelete(budget._id)}>🗑️</button>
          </div>
        </div>
        <div className="budget-amounts">
          <div>Budget: <strong>{limitAmount}€</strong></div>
          <div>Dépensé: <strong>{spent}€</strong></div>
          <div>Restant: <strong className={remaining < 0 ? 'text-danger' : 'text-success'}>{remaining}€</strong></div>
        </div>
        <ProgressBar spent={spent} limit={limitAmount} />
        <div className="alert-message">{alertMessage}</div>
      </div>
      {showEditModal && (
        <EditBudgetModal
          budget={budget}
          onClose={() => setShowEditModal(false)}
          onUpdate={handleUpdate}
        />
      )}
    </>
  );
};

export default BudgetCard;