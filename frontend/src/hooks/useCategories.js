import { useState, useEffect } from 'react';
import { CATEGORIES as DEFAULT_CATEGORIES } from '../constants/categories';

const STORAGE_KEY = 'user_categories';

export const useCategories = () => {
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setCategories(JSON.parse(stored));
    }
  }, []);

  const addCategory = (newCategory) => {
    if (!newCategory || categories.includes(newCategory)) return;
    const updated = [...categories, newCategory];
    setCategories(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  return { categories, addCategory };
};