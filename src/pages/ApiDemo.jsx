import { useState, useEffect } from 'react';
import { apiServices, testConnection } from '../services/api';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { CheckCircleIcon, XCircleIcon, ArrowPathIcon } from '@heroicons/react/24/outline';

const ApiDemo = () => {
  const [testResult, setTestResult] = useState(null);
  const [users, setUsers] = useState(null);
  const [loading, setLoading] = useState(false);
  const [usersLoading, setUsersLoading] = useState(false);
  const [error, setError] = useState(null);

  // Carregar usuários na inicialização
  useEffect(() => {
    fetchUsers();
  }, []);

  // Buscar usuários
  const fetchUsers = async () => {
    try {
      setUsersLoading(true);
      setError(null);
      console.log('🚀 Buscando usuários...');
      
      const response = await apiServices.members.getAll();
      console.log('✅ Usuários carregados:', response.data);
      
      setUsers(response.data);
    } catch (err) {
      console.error('❌ Erro ao buscar usuários:', err);
      setError(err.message || 'Erro ao carregar usuários');
    } finally {
      setUsersLoading(false);
    }
  };

  // Testar conexão
  const handleTestConnection = async () => {
    try {
      setLoading(true);
      console.log('🔗 Testando conexão...');
      
      const result = await testConnection();
      console.log('🔗 Resultado do teste:', result);
      
      setTestResult(result);
    } catch (err) {
      console.error('❌ Erro no teste de conexão:', err);
      setTestResult({ success: false, error: err.message });
    } finally {
      setLoading(false);
    }
  };

  // Criar usuário
  const handleCreateUser = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const newUser = {
        name: 'Novo Usuário Academia',
        email: 'novo@academia.com',
        phone: '(11) 99999-0000',
        username: 'novousuario'
      };

      console.log('➕ Criando usuário:', newUser);
      
      const response = await apiServices.members.create(newUser);
      console.log('✅ Usuário criado:', response.data);
      
      // Adicionar o novo usuário à lista local (simulação)
      if (users) {
        setUsers([response.data, ...users]);
      }
      
      alert('✅ Usuário criado com sucesso! (simulação)');
    } catch (err) {
      console.error('❌ Erro ao criar usuário:', err);
      setError(err.message || 'Erro ao criar usuário');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Demonstração de APIs</h1>
        <p className="text-gray-600 mt-2">Teste da integração com APIs externas - JSONPlaceholder</p>
      </div>

      {/* Teste de Conectividade */}
      <Card className="p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Teste de Conectividade</h2>
        
        <div className="flex items-center gap-4 mb-4">
          <Button 
            onClick={handleTestConnection} 
            disabled={loading}
            className="flex items-center gap-2"
          >
            {loading && <ArrowPathIcon className="h-4 w-4 animate-spin" />}
            Testar Conexão
          </Button>
          
          {testResult && (
            <div className={`flex items-center gap-2 ${testResult.success ? 'text-green-600' : 'text-red-600'}`}>
              {testResult.success ? (
                <>
                  <CheckCircleIcon className="h-5 w-5" />
                  <span>Conexão estabelecida com sucesso!</span>
                </>
              ) : (
                <>
                  <XCircleIcon className="h-5 w-5" />
                  <span>Erro: {testResult.error}</span>
                </>
              )}
            </div>
          )}
        </div>

        {testResult?.success && testResult.data && (
          <div className="bg-green-50 border border-green-200 rounded-md p-4">
            <h3 className="font-medium text-green-800 mb-2">Dados do teste:</h3>
            <pre className="text-sm text-green-700 overflow-auto">
              {JSON.stringify(testResult.data, null, 2)}
            </pre>
          </div>
        )}
      </Card>

      {/* Lista de Usuários da API */}
      <Card className="p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Usuários da API</h2>
          <div className="flex gap-2">
            <Button 
              variant="secondary" 
              onClick={fetchUsers}
              disabled={usersLoading}
              className="flex items-center gap-2"
            >
              {usersLoading ? (
                <ArrowPathIcon className="h-4 w-4 animate-spin" />
              ) : (
                <ArrowPathIcon className="h-4 w-4" />
              )}
              Recarregar
            </Button>
            <Button 
              onClick={handleCreateUser}
              disabled={loading}
              className="flex items-center gap-2"
            >
              {loading && <ArrowPathIcon className="h-4 w-4 animate-spin" />}
              Criar Usuário
            </Button>
          </div>
        </div>

        {/* Estados de Loading */}
        {usersLoading && (
          <div className="text-center py-8">
            <div className="inline-flex items-center gap-2">
              <ArrowPathIcon className="h-5 w-5 animate-spin" />
              Carregando usuários da API...
            </div>
          </div>
        )}

        {/* Erro */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-4">
            <div className="flex items-center gap-2 text-red-600">
              <XCircleIcon className="h-5 w-5" />
              <span>{error}</span>
            </div>
          </div>
        )}

        {/* Lista de Usuários */}
        {users && !usersLoading && (
          <div>
            <p className="text-sm text-gray-600 mb-4">
              Total de usuários carregados: {users.length}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {users.slice(0, 6).map((user) => (
                <div key={user.id} className="border rounded-lg p-4 bg-gray-50">
                  <h3 className="font-semibold text-gray-900">{user.name}</h3>
                  <p className="text-sm text-gray-600">{user.email}</p>
                  <p className="text-sm text-gray-600">{user.phone}</p>
                  {user.username && (
                    <p className="text-sm text-gray-600">@{user.username}</p>
                  )}
                  <div className="mt-2 text-xs text-gray-500">
                    ID: {user.id}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Card>

      {/* Informações Técnicas */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Informações Técnicas</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium mb-2">Configuração da API</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• <strong>Base URL:</strong> jsonplaceholder.typicode.com</li>
              <li>• <strong>Timeout:</strong> 10 segundos</li>
              <li>• <strong>Content-Type:</strong> application/json</li>
              <li>• <strong>Interceptors:</strong> Configurados</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium mb-2">Funcionalidades</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• <strong>Estados de loading:</strong> ✅</li>
              <li>• <strong>Tratamento de erros:</strong> ✅</li>
              <li>• <strong>Console logs:</strong> ✅</li>
              <li>• <strong>Feedback visual:</strong> ✅</li>
            </ul>
          </div>
        </div>

        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-md">
          <p className="text-sm text-blue-700">
            <strong>💡 Dica:</strong> Abra o console do navegador (F12) para ver os logs detalhados das requisições HTTP.
          </p>
        </div>
      </Card>
    </div>
  );
};

export default ApiDemo;