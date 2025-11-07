import Card from '../components/ui/Card';
import { useApp } from '../context/AppContext';

const Dashboard = () => {
  // Usar o hook personalizado para acessar o estado global
  const { state } = useApp();
  const { membros, instructors, trainings, equipments } = state; // Destructuring do estado

  // Usando arrow functions e destructuring para calcular estatísticas
  const stats = [
    {
      name: 'Total de Membros',
      value: membros.length,
      description: `${membros.filter(m => m.status === 'Ativo').length} ativos`
    },
    {
      name: 'Instrutores',
      value: instructors.length,
      description: 'Disponíveis'
    },
    {
      name: 'Treinos',
      value: trainings.length,
      description: 'Programados'
    },
    {
      name: 'Equipamentos',
      value: equipments.length,
      description: `${equipments.filter(e => e.status === 'Funcionando').length} funcionando`
    }
  ];

  // Função para obter membros ativos usando arrow function e filter
  const getMembrosAtivos = () => membros.filter(membro => membro.status === 'Ativo');

  // Função para obter equipamentos em manutenção usando arrow function
  const getEquipamentosManutencao = () => equipments.filter(eq => eq.status === 'Manutenção');

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">Visão geral do sistema de academia</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <Card key={stat.name} className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {stat.value}
            </div>
            <div className="text-lg font-medium text-gray-900 mb-1">
              {stat.name}
            </div>
            <div className="text-sm text-gray-500">
              {stat.description}
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Membros Ativos">
          <div className="space-y-3">
            {getMembrosAtivos().slice(0, 3).map((membro) => (
              <div key={membro.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <div>
                  <p className="font-medium text-gray-900">{membro.nome}</p>
                  <p className="text-sm text-gray-500">{membro.plano}</p>
                </div>
                <span className={`px-2 py-1 text-sm font-medium rounded-full ${
                  membro.status === 'Ativo' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {membro.status}
                </span>
              </div>
            ))}
            {getMembrosAtivos().length === 0 && (
              <p className="text-gray-500 text-center py-4">Nenhum membro ativo</p>
            )}
          </div>
        </Card>

        <Card title="Status dos Equipamentos">
          <div className="space-y-3">
            {equipments.map((equipamento) => (
              <div key={equipamento.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <div>
                  <p className="font-medium text-gray-900">{equipamento.name}</p>
                  <p className="text-sm text-gray-500">{equipamento.category}</p>
                </div>
                <span className={`px-2 py-1 text-sm font-medium rounded-full ${
                  equipamento.status === 'Funcionando' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {equipamento.status}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Alertas */}
      {getEquipamentosManutencao().length > 0 && (
        <div className="mt-6">
          <Card className="border-yellow-200 bg-yellow-50">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-yellow-800">
                  {/* Template literal para alerta dinâmico */}
                  {`${getEquipamentosManutencao().length} equipamento(s) em manutenção`}
                </h3>
                <p className="text-sm text-yellow-700">
                  Verifique os equipamentos que precisam de atenção.
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Dashboard;