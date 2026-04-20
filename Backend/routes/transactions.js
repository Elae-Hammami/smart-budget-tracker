const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const transactionController = require('../controllers/transactionController');

// Toutes les routes nécessitent l'authentification
router.use(auth);

router.get('/', transactionController.getAll);
router.post('/', transactionController.create);
router.put('/:id', transactionController.update);
router.delete('/:id', transactionController.delete);
router.get('/dashboard', transactionController.getDashboardStats);

module.exports = router;