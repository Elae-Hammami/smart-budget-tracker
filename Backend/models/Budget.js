const mongoose = require('mongoose');

const budgetSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  category: {
    type: String,
    required: true,
    trim: true
  },
  limitAmount: {
    type: Number,
    required: true,
    min: 0
  },
  monthYear: {
    type: String,
    required: true,
    // Format: YYYY-MM
    match: /^\d{4}-\d{2}$/
  }
});

// Index composé pour éviter les doublons par utilisateur/catégorie/mois
budgetSchema.index({ userId: 1, category: 1, monthYear: 1 }, { unique: true });

module.exports = mongoose.model('Budget', budgetSchema);