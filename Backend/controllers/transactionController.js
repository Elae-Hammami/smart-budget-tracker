const Transaction = require('../models/Transaction');

// Obtenir toutes les transactions de l'utilisateur connecté
exports.getAll = async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.userId }).sort({ date: -1 });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la récupération des transactions' });
  }
};

// Créer une nouvelle transaction
exports.create = async (req, res) => {
  try {
    const { amount, type, category, date, description } = req.body;
    if (!amount || !type || !category || !date) {
      return res.status(400).json({ error: 'Montant, type, catégorie et date sont requis' });
    }
    const transaction = new Transaction({
      userId: req.userId,
      amount,
      type,
      category,
      date,
      description: description || ''
    });
    await transaction.save();
    res.status(201).json(transaction);
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la création de la transaction' });
  }
};

// Modifier une transaction
exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const transaction = await Transaction.findOneAndUpdate(
      { _id: id, userId: req.userId },
      updates,
      { new: true, runValidators: true }
    );
    if (!transaction) return res.status(404).json({ error: 'Transaction non trouvée' });
    res.json(transaction);
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la mise à jour' });
  }
};

// Supprimer une transaction
exports.delete = async (req, res) => {
  try {
    const { id } = req.params;
    const transaction = await Transaction.findOneAndDelete({ _id: id, userId: req.userId });
    if (!transaction) return res.status(404).json({ error: 'Transaction non trouvée' });
    res.json({ message: 'Transaction supprimée avec succès' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la suppression' });
  }
};

// Statistiques pour le dashboard
exports.getDashboardStats = async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.userId });
    
    let totalRevenus = 0;
    let totalDepenses = 0;
    const depensesParCategorie = {};
    const evolution = {}; // format { "2025-01": { revenus, depenses } }

    transactions.forEach(t => {
      const month = t.date.toISOString().slice(0, 7); // YYYY-MM
      if (!evolution[month]) evolution[month] = { revenus: 0, depenses: 0 };

      if (t.type === 'revenu') {
        totalRevenus += t.amount;
        evolution[month].revenus += t.amount;
      } else {
        totalDepenses += t.amount;
        evolution[month].depenses += t.amount;
        depensesParCategorie[t.category] = (depensesParCategorie[t.category] || 0) + t.amount;
      }
    });

    const solde = totalRevenus - totalDepenses;
    
    // Transformer evolution en tableau trié
    const evolutionArray = Object.keys(evolution).sort().map(month => ({
      month,
      revenus: evolution[month].revenus,
      depenses: evolution[month].depenses
    }));

    res.json({
      totalRevenus,
      totalDepenses,
      solde,
      depensesParCategorie,
      evolution: evolutionArray
    });
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors du calcul des statistiques' });
  }
};