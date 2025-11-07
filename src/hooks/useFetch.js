import { useState, useEffect } from 'react';

// Hook para fazer requisições HTTP com estado de loading e erro
export const useFetch = (apiCall, dependencies = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await apiCall();
        setData(response.data);
      } catch (err) {
        setError(err.message || 'Erro ao carregar dados');
        console.error('Erro no useFetch:', err);
      } finally {
        setLoading(false);
      }
    };

    if (apiCall) {
      fetchData();
    }
  }, dependencies);

  // Função para recarregar os dados
  const refetch = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await apiCall();
      setData(response.data);
    } catch (err) {
      setError(err.message || 'Erro ao recarregar dados');
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, refetch };
};

// Hook para operações CRUD com API
export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const executeRequest = async (apiCall, successMessage = 'Operação realizada com sucesso') => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await apiCall();
      
      // Simular notificação de sucesso (pode integrar com react-hot-toast depois)
      console.log(`✅ ${successMessage}`);
      
      return { success: true, data: response.data };
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Erro na operação';
      setError(errorMessage);
      
      console.error('Erro na operação:', err);
      
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  return { executeRequest, loading, error };
};

export default useFetch;