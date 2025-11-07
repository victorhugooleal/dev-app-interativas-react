import { useState, useEffect } from 'react';

// Hook para gerenciar localStorage com JSON
export const useLocalStorage = (key, initialValue) => {
  // Função para obter valor inicial usando arrow function
  const getValue = () => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Erro ao ler localStorage key "${key}":`, error);
      return initialValue;
    }
  };

  const [storedValue, setStoredValue] = useState(getValue);

  // Função para salvar valor usando arrow function
  const setValue = (value) => {
    try {
      // Permite que value seja uma função como em useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.warn(`Erro ao salvar no localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
};