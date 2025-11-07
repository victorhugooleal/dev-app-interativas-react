import { useState, useEffect } from 'react';

// Hook para debounce de busca/filtro
export const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Usando arrow function para timer
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup usando arrow function
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]); // Dependency array

  return debouncedValue;
};