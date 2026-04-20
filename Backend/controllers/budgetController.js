const Budget = require('../models/Budget');

exports.getBudgets = async (req, res) => {
  try {
    const budgets = await Budget.find({ userId: req.userId });
    res.json(budgets);
  } catch (err) {
    res.status(500).json({ error: 'Erreur récupération budgets' });
  }
};

exports.createOrUpdateBudget = async (req, res) => {
  try {
    const { category, limitAmount, monthYear } = req.body;
    const budget = await Budget.findOneAndUpdate(
      { userId: req.userId, category, monthYear },
      { limitAmount },
      { upsert: true, new: true }
    );
    res.json(budget);
  } catch (err) {
    res.status(500).json({ error: 'Erreur création/mise à jour budget' });
  }
};

exports.deleteBudget = async (req, res) => {
  try {
    const { id } = req.params;
    await Budget.findOneAndDelete({ _id: id, userId: req.userId });
    res.json({ message: 'Budget supprimé' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur suppression' });
  }
};
// Ajoutez cette fonction
exports.updateBudget = async (req, res) => {
  try {
    const { id } = req.params;
    const { category, limitAmount, monthYear } = req.body;
    if (!category || !limitAmount || !monthYear) {
      return res.status(400).json({ error: 'Tous les champs sont requis' });
    }
    const budget = await Budget.findOneAndUpdate(
      { _id: id, userId: req.userId },
      { category, limitAmount, monthYear },
      { new: true, runValidators: true }
    );
    if (!budget) return res.status(404).json({ error: 'Budget non trouvé' });
    res.json(budget);
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la mise à jour' });
  }
};