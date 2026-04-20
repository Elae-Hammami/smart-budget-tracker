import React, { useState } from 'react';
import api from '../services/api';
import { useCategories } from '../hooks/useCategories';

const EditBudgetModal = ({ budget, onClose, onUpdate }) => {
  const { categories, addCategory } = useCategories();
  const [formData, setFormData] = useState({
    category: budget.category,
    limitAmount: budget.limitAmount,
    monthYear: budget.monthYear
  });
  const [newCategory, setNewCategory] = useState('');
  const [showNewInput, setShowNewInput] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [extraAmount, setExtraAmount] = useState('');
  const [extraDesc, setExtraDesc] = useState('');
  const [addingExpense, setAddingExpense] = useState(false);
  const [expenseSuccess, setExpenseSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddCategory = () => {
    if (newCategory.trim()) {
      addCategory(newCategory.trim());
      setFormData({ ...formData, category: newCategory.trim() });
      setNewCategory('');
      setShowNewInput(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.put(`/budgets/${budget._id}`, formData);
      onUpdate(res.data);
      onClose(); // ferme après succès
    } catch (err) {
      setError(err.response?.data?.error || 'Erreur lors de la modification');
      setLoading(false);
    }
  };

  const handleAddExpense = async () => {
    if (!extraAmount || parseFloat(extraAmount) <= 0) {
      setError('Veuillez entrer un montant valide (supérieur à 0)');
      return;
    }
    setAddingExpense(true);
    setError('');
    try {
      const today = new Date().toISOString().slice(0, 10);
      const newTransaction = {
        amount: parseFloat(extraAmount),
        type: 'dépense',
        category: formData.category,
        date: today,
        description: extraDesc.trim() || `Dépense ajoutée depuis budget ${formData.category}`
      };
      await api.post('/transactions', newTransaction);
      setExpenseSuccess(`✅ Dépense de ${extraAmount}€ ajoutée !`);
      setExtraAmount('');
      setExtraDesc('');
      onUpdate(budget); // force refresh
      setTimeout(() => setExpenseSuccess(''), 3000);
    } catch (err) {
      setError('Erreur lors de l’ajout de la dépense');
    } finally {
      setAddingExpense(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>✏️ Modifier le budget</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        {error && <div className="modal-error">{error}</div>}
        {expenseSuccess && <div className="modal-success">{expenseSuccess}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Catégorie</label>
            <select name="category" value={formData.category} onChange={handleChange} required>
              <option value="">-- Choisir --</option>
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            {!showNewInput ? (
              <button type="button" className="link-btn" onClick={() => setShowNewInput(true)}>+ Ajouter une catégorie</button>
            ) : (
              <div className="inline-group">
                <input type="text" placeholder="Nouvelle catégorie" value={newCategory} onChange={e => setNewCategory(e.target.value)} />
                <button type="button" onClick={handleAddCategory}>Ajouter</button>
                <button type="button" onClick={() => setShowNewInput(false)}>Annuler</button>
              </div>
            )}
          </div>

          <div className="form-group">
            <label>Montant limite (€)</label>
            <input type="number" step="0.01" name="limitAmount" value={formData.limitAmount} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Mois</label>
            <input type="month" name="monthYear" value={formData.monthYear} onChange={handleChange} required />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Mise à jour...' : 'Mettre à jour le budget'}
          </button>
        </form>

        <hr className="modal-divider" />

        <div className="expense-section">
          <h4>➕ Ajouter une dépense pour cette catégorie</h4>
          <div className="form-group">
            <label>Montant (€)</label>
            <input type="number" step="0.01" placeholder="Ex: 25.50" value={extraAmount} onChange={e => setExtraAmount(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Description (optionnel)</label>
            <input type="text" placeholder="Ex: Courses" value={extraDesc} onChange={e => setExtraDesc(e.target.value)} />
          </div>
          <button type="button" className="btn-secondary" onClick={handleAddExpense} disabled={addingExpense}>
            {addingExpense ? 'Ajout en cours...' : '➕ Ajouter cette dépense'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditBudgetModal;