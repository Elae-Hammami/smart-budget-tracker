const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const budgetController = require('../controllers/budgetController');

// Toutes les routes nécessitent une authentification
router.use(auth);

// Obtenir tous les budgets de l'utilisateur
router.get('/', budgetController.getBudgets);

// Créer ou mettre à jour un budget pour une catégorie et un mois donné
router.post('/', budgetController.createOrUpdateBudget);

// Supprimer un budget par son ID
router.delete('/:id', budgetController.deleteBudget);
router.put('/:id', budgetController.updateBudget);

module.exports = router;