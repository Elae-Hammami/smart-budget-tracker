import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Spinner from '../components/Spinner';
import { useCategories } from '../hooks/useCategories';

const Transactions = () => {
  const { categories, addCategory } = useCategories();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    amount: '',
    type: 'dépense',
    category: '',
    date: new Date().toISOString().slice(0, 10),
    description: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [showNewCategoryInput, setShowNewCategoryInput] = useState(false);

  const fetchTransactions = async () => {
    try {
      const res = await api.get('/transactions');
      setTransactions(res.data);
    } catch (err) {
      setError('Erreur lors du chargement des transactions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddCategory = () => {
    if (newCategory.trim()) {
      addCategory(newCategory.trim());
      setFormData({ ...formData, category: newCategory.trim() });
      setNewCategory('');
      setShowNewCategoryInput(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!formData.amount || !formData.category || !formData.date) {
      setFormError('Montant, catégorie et date sont requis');
      return;
    }
    try {
      if (editingId) {
        await api.put(`/transactions/${editingId}`, formData);
      } else {
        await api.post('/transactions', formData);
      }
      resetForm();
      fetchTransactions();
    } catch (err) {
      setFormError('Erreur lors de l\'enregistrement');
    }
  };

  const handleEdit = (transaction) => {
    setEditingId(transaction._id);
    setFormData({
      amount: transaction.amount,
      type: transaction.type,
      category: transaction.category,
      date: transaction.date.slice(0, 10),
      description: transaction.description || ''
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer cette transaction ?')) {
      try {
        await api.delete(`/transactions/${id}`);
        fetchTransactions();
      } catch (err) {
        alert('Erreur lors de la suppression');
      }
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      amount: '',
      type: 'dépense',
      category: '',
      date: new Date().toISOString().slice(0, 10),
      description: ''
    });
  };

  if (loading) return <Spinner />;

  return (
    <div className="fade-in">
      <h2 className="mb-4">
        <i className="fas fa-exchange-alt me-2" style={{ color: '#3498db' }}></i>
        Transactions
      </h2>
      <div className="row">
        <div className="col-lg-5 mb-4">
          <div className="form-modern">
            <h5 className="mb-3">
              {editingId ? <><i className="fas fa-edit me-2"></i>Modifier</> : <><i className="fas fa-plus-circle me-2"></i>Ajouter</>}
            </h5>
            {formError && <div className="alert alert-danger">{formError}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Montant (€)</label>
                <input type="number" step="0.01" name="amount" className="form-control" value={formData.amount} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Type</label>
                <select name="type" className="form-control" value={formData.type} onChange={handleChange}>
                  <option value="dépense">Dépense</option>
                  <option value="revenu">Revenu</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Catégorie</label>
                <select
                  name="category"
                  className="form-control"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Choisir une catégorie --</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                {!showNewCategoryInput ? (
                  <button
                    type="button"
                    className="btn btn-link btn-sm mt-1 p-0"
                    onClick={() => setShowNewCategoryInput(true)}
                  >
                    + Ajouter une nouvelle catégorie
                  </button>
                ) : (
                  <div className="mt-2 d-flex gap-2">
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      placeholder="Nom de la catégorie"
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                    />
                    <button type="button" className="btn btn-sm btn-success" onClick={handleAddCategory}>
                      Ajouter
                    </button>
                    <button type="button" className="btn btn-sm btn-secondary" onClick={() => setShowNewCategoryInput(false)}>
                      Annuler
                    </button>
                  </div>
                )}
              </div>
              <div className="mb-3">
                <label className="form-label">Date</label>
                <input type="date" name="date" className="form-control" value={formData.date} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea name="description" className="form-control" value={formData.description} onChange={handleChange} rows="2"></textarea>
              </div>
              <button type="submit" className="btn btn-primary-modern btn-modern me-2">
                <i className="fas fa-save me-1"></i> {editingId ? 'Mettre à jour' : 'Ajouter'}
              </button>
              {editingId && (
                <button type="button" className="btn btn-secondary btn-modern" onClick={resetForm}>
                  <i className="fas fa-times me-1"></i> Annuler
                </button>
              )}
            </form>
          </div>
        </div>
        <div className="col-lg-7">
          {error && <div className="alert alert-danger">{error}</div>}
          {transactions.length === 0 ? (
            <div className="text-center p-5">
              <i className="fas fa-inbox fa-3x text-muted mb-3"></i>
              <p>Aucune transaction. Ajoutez-en une !</p>
            </div>
          ) : (
            transactions.map(t => (
              <div key={t._id} className="transaction-item d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="mb-1">{t.category}</h6>
                  <small className="text-muted">
                    <i className="far fa-calendar-alt me-1"></i>{new Date(t.date).toLocaleDateString()}
                    {t.description && <><i className="fas fa-comment ms-2 me-1"></i>{t.description}</>}
                  </small>
                </div>
                <div className="text-end">
                  <div className="mb-1">
                    <span className={`badge-modern ${t.type === 'revenu' ? 'badge-revenu' : 'badge-depense'}`}>
                      {t.type === 'revenu' ? '+' : '-'} {t.amount} €
                    </span>
                  </div>
                  <div>
                    <button className="btn btn-sm btn-outline-primary me-1" onClick={() => handleEdit(t)}>
                      <i className="fas fa-edit"></i>
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(t._id)}>
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Transactions;