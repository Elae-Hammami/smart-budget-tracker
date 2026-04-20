import React, { useState } from 'react';
import { useCategories } from '../hooks/useCategories';

const AddBudgetForm = ({ onAdd, loading }) => {
  const { categories, addCategory } = useCategories();
  const [formData, setFormData] = useState({
    category: '',
    limitAmount: '',
    monthYear: new Date().toISOString().slice(0, 7)
  });
  const [newCategory, setNewCategory] = useState('');
  const [showNewInput, setShowNewInput] = useState(false);
  const [error, setError] = useState('');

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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.category || !formData.limitAmount || !formData.monthYear) {
      setError('Tous les champs sont requis');
      return;
    }
    if (formData.limitAmount <= 0) {
      setError('Le montant doit être supérieur à 0');
      return;
    }
    onAdd(formData);
    setFormData({ ...formData, category: '', limitAmount: '' });
    setError('');
  };

  return (
    <div className="add-budget-modal">
      <div className="add-budget-header">
        <i className="fas fa-plus-circle"></i>
        <h3>Nouveau budget</h3>
      </div>

      {error && <div className="modal-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Catégorie</label>
          <div className="category-select-wrapper">
            <select name="category" value={formData.category} onChange={handleChange} required>
              <option value="">-- Choisir --</option>
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            {!showNewInput ? (
              <button type="button" className="link-btn" onClick={() => setShowNewInput(true)}>
                + Ajouter une catégorie
              </button>
            ) : (
              <div className="inline-group">
                <input
                  type="text"
                  placeholder="Nom de la catégorie"
                  value={newCategory}
                  onChange={e => setNewCategory(e.target.value)}
                />
                <button type="button" onClick={handleAddCategory}>Ajouter</button>
                <button type="button" onClick={() => setShowNewInput(false)}>Annuler</button>
              </div>
            )}
          </div>
        </div>

        <div className="form-group">
          <label>Montant limite (€)</label>
          <input
            type="number"
            step="0.01"
            name="limitAmount"
            placeholder="Ex: 500"
            value={formData.limitAmount}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Mois</label>
          <input type="month" name="monthYear" value={formData.monthYear} onChange={handleChange} required />
        </div>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? <i className="fas fa-spinner fa-spin"></i> : 'Enregistrer'}
        </button>
      </form>
    </div>
  );
};

export default AddBudgetForm;