import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';

export const useBudgetData = (selectedMonth) => {
  const [budgets, setBudgets] = useState([]);
  const [expensesByCategory, setExpensesByCategory] = useState({});
  const [totalRevenus, setTotalRevenus] = useState(0);
  const [totalDepenses, setTotalDepenses] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      // 1. Récupérer tous les budgets
      const budgetsRes = await api.get('/budgets');
      const allBudgets = budgetsRes.data;

      // 2. Récupérer toutes les transactions
      const transactionsRes = await api.get('/transactions');
      const transactions = transactionsRes.data;

      // 3. Plage du mois sélectionné
      const startDate = new Date(selectedMonth + '-01');
      const endDate = new Date(selectedMonth + '-01');
      endDate.setMonth(endDate.getMonth() + 1);
      endDate.setDate(0);

      // 4. Filtrer les transactions du mois (tous types)
      const monthlyTransactions = transactions.filter(t => {
        const transDate = new Date(t.date);
        return transDate >= startDate && transDate <= endDate;
      });

      // 5. Calculer revenus et dépenses totaux du mois
      const revenus = monthlyTransactions
        .filter(t => t.type === 'revenu')
        .reduce((sum, t) => sum + t.amount, 0);
      const depenses = monthlyTransactions
        .filter(t => t.type === 'dépense')
        .reduce((sum, t) => sum + t.amount, 0);
      setTotalRevenus(revenus);
      setTotalDepenses(depenses);

      // 6. Agrégation des dépenses par catégorie
      const monthlyExpenses = monthlyTransactions.filter(t => t.type === 'dépense');
      const expenses = {};
      monthlyExpenses.forEach(exp => {
        expenses[exp.category] = (expenses[exp.category] || 0) + exp.amount;
      });
      setExpensesByCategory(expenses);

      // 7. Filtrer les budgets du mois sélectionné
      const filteredBudgets = allBudgets.filter(b => b.monthYear === selectedMonth);
      setBudgets(filteredBudgets);
      setError('');
    } catch (err) {
      console.error(err);
      setError('Impossible de charger les données');
    } finally {
      setLoading(false);
    }
  }, [selectedMonth]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const refetch = () => fetchData();

  return {
    budgets,
    expensesByCategory,
    totalRevenus,
    totalDepenses,
    loading,
    error,
    refetch
  };
};