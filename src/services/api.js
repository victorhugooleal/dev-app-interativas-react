import axios from 'axios';

// Configuração base do Axios
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com', // API de exemplo para desenvolvimento
  timeout: 10000, // 10 segundos
  headers: {
    'Content-Type': 'application/json',
  }
});

// Interceptor para requisições
api.interceptors.request.use(
  (config) => {
    // Adicionar token de autenticação se existir
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    console.log(`🚀 Fazendo requisição ${config.method?.toUpperCase()} para: ${config.url}`);
    return config;
  },
  (error) => {
    console.error('Erro na configuração da requisição:', error);
    return Promise.reject(error);
  }
);

// Interceptor para respostas
api.interceptors.response.use(
  (response) => {
    console.log(`✅ Resposta recebida de: ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('Erro na resposta da API:', error);
    
    // Tratamento de erros específicos
    if (error.response?.status === 401) {
      // Token expirado ou inválido
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    
    return Promise.reject(error);
  }
);

// Serviços da API
export const apiServices = {
  // Membros
  members: {
    getAll: () => api.get('/users'),
    getById: (id) => api.get(`/users/${id}`),
    create: (data) => api.post('/users', data),
    update: (id, data) => api.put(`/users/${id}`, data),
    delete: (id) => api.delete(`/users/${id}`)
  },
  
  // Posts (exemplo para treinos)
  posts: {
    getAll: () => api.get('/posts'),
    getById: (id) => api.get(`/posts/${id}`),
    create: (data) => api.post('/posts', data),
    update: (id, data) => api.put(`/posts/${id}`, data),
    delete: (id) => api.delete(`/posts/${id}`)
  },
  
  // Photos (exemplo para equipamentos)
  photos: {
    getAll: () => api.get('/photos'),
    getById: (id) => api.get(`/photos/${id}`),
    create: (data) => api.post('/photos', data),
    update: (id, data) => api.put(`/photos/${id}`, data),
    delete: (id) => api.delete(`/photos/${id}`)
  }
};

// Função para testar conectividade
export const testConnection = async () => {
  try {
    const response = await api.get('/users/1');
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export default api;