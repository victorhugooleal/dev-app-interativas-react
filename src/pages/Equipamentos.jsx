import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useDebounce } from '../hooks/useDebounce';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import { PlusIcon, PencilIcon, TrashIcon, CheckCircleIcon, WrenchScrewdriverIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';

const Equipamentos = () => {
  const { state, addEquipment, updateEquipment, removeEquipment } = useApp();
  const { equipments } = state; // Usando destructuring como em Membros
  
  const [showForm, setShowForm] = useState(false);
  const [editingEquipment, setEditingEquipment] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [equipmentToDelete, setEquipmentToDelete] = useState(null);

  const debouncedSearch = useDebounce(searchTerm, 300);

  // Filtrar seguindo exatamente o padrão de Membros
  const filteredEquipments = equipments.filter(equipment => {
    // Filtro por status
    if (statusFilter !== 'all' && equipment.status !== statusFilter) {
      return false;
    }
    
    // Filtro por pesquisa
    return equipment.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
           equipment.category.toLowerCase().includes(debouncedSearch.toLowerCase());
  });

  const handleCreate = () => {
    setEditingEquipment(null);
    setShowForm(true);
  };

  const handleEdit = (equipment) => {
    setEditingEquipment(equipment);
    setShowForm(true);
  };

  const handleDelete = (equipment) => {
    setEquipmentToDelete(equipment);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (equipmentToDelete) {
      removeEquipment(equipmentToDelete.id);
      setShowDeleteModal(false);
      setEquipmentToDelete(null);
    }
  };

  const handleFormSubmit = (formData) => {
    if (editingEquipment) {
      updateEquipment(editingEquipment.id, formData);
    } else {
      addEquipment(formData);
    }
    setShowForm(false);
    setEditingEquipment(null);
  };

  // Função para obter cor e ícone do status
  const getStatusInfo = (status) => {
    const statusMap = {
      'Funcionando': {
        color: 'bg-green-100 text-green-800',
        icon: CheckCircleIcon
      },
      'Manutenção': {
        color: 'bg-yellow-100 text-yellow-800',
        icon: WrenchScrewdriverIcon
      },
      'Quebrado': {
        color: 'bg-red-100 text-red-800',
        icon: ExclamationTriangleIcon
      }
    };
    return statusMap[status] || statusMap['Funcionando'];
  };

  // Função para obter cor da categoria
  const getCategoryColor = (category) => {
    const colors = {
      'Cardio': 'bg-blue-100 text-blue-800',
      'Musculação': 'bg-purple-100 text-purple-800',
      'Funcional': 'bg-green-100 text-green-800',
      'Acessórios': 'bg-gray-100 text-gray-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Equipamentos</h1>
        <p className="text-gray-600 mt-2">Gerencie os equipamentos da academia</p>
      </div>

      <div className="mb-6 flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
          <div className="w-full sm:w-80">
            <Input
              type="text"
              placeholder="Buscar equipamentos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="w-full sm:w-48">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Todos os Status</option>
              <option value="Funcionando">Funcionando</option>
              <option value="Manutenção">Manutenção</option>
              <option value="Quebrado">Quebrado</option>
            </select>
          </div>
        </div>
        
        <Button onClick={handleCreate} className="flex items-center gap-2">
          <PlusIcon className="h-5 w-5" style={{ width: '20px', height: '20px', maxWidth: '20px', maxHeight: '20px' }} />
          Adicionar Equipamento
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {filteredEquipments.length > 0 ? (
          filteredEquipments.map((equipment) => {
            const statusInfo = getStatusInfo(equipment.status);
            const StatusIcon = statusInfo.icon;
            
            return (
              <Card key={equipment.id} className="p-6">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">{equipment.name}</h3>
                  <span className={`inline-block px-2 py-1 text-xs rounded-full mt-2 ${getCategoryColor(equipment.category)}`}>
                    {equipment.category}
                  </span>
                </div>
                
                <div className="space-y-3 mb-4">
                  <div className={`flex items-center gap-2 px-3 py-2 rounded-md ${statusInfo.color}`}>
                    <StatusIcon 
                      className="h-4 w-4" 
                      style={{ 
                        width: '16px', 
                        height: '16px', 
                        maxWidth: '16px', 
                        maxHeight: '16px',
                        minWidth: '16px',
                        minHeight: '16px',
                        flexShrink: 0
                      }} 
                    />
                    <span className="text-sm font-medium">{equipment.status}</span>
                  </div>
                  
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">Última manutenção:</span>
                    <br />
                    {equipment.lastMaintenance ? new Date(equipment.lastMaintenance).toLocaleDateString('pt-BR') : 'Não informado'}
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t">
                  <Button
                    onClick={() => handleEdit(equipment)}
                    variant="secondary"
                    size="sm"
                    className="flex items-center gap-1"
                  >
                    <PencilIcon className="h-4 w-4" style={{ width: '16px', height: '16px', maxWidth: '16px', maxHeight: '16px' }} />
                    Editar
                  </Button>
                  <Button
                    onClick={() => handleDelete(equipment)}
                    variant="danger"
                    size="sm"
                    className="flex items-center gap-1"
                  >
                    <TrashIcon className="h-4 w-4" style={{ width: '16px', height: '16px', maxWidth: '16px', maxHeight: '16px' }} />
                    Excluir
                  </Button>
                </div>
              </Card>
            );
          })
        ) : (
          <div className="col-span-full text-center py-8">
            <p className="text-gray-500">Nenhum equipamento encontrado</p>
          </div>
        )}
      </div>

      {/* Modal para formulário */}
      <Modal
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          setEditingEquipment(null);
        }}
        title={editingEquipment ? 'Editar Equipamento' : 'Adicionar Equipamento'}
      >
        <EquipmentForm
          equipment={editingEquipment}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingEquipment(null);
          }}
        />
      </Modal>

      {/* Modal de confirmação de exclusão */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Confirmar Exclusão"
      >
        <div className="p-4">
          <p className="text-gray-600 mb-4">
            Tem certeza que deseja excluir o equipamento <strong>{equipmentToDelete?.name}</strong>?
          </p>
          <div className="flex gap-3 justify-end">
            <Button
              onClick={() => setShowDeleteModal(false)}
              variant="secondary"
            >
              Cancelar
            </Button>
            <Button
              onClick={confirmDelete}
              variant="danger"
            >
              Excluir
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

// Componente de formulário
const EquipmentForm = ({ equipment, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: equipment?.name || '',
    category: equipment?.category || '',
    status: equipment?.status || 'Funcionando',
    lastMaintenance: equipment?.lastMaintenance || ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Nome
        </label>
        <Input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Categoria
        </label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        >
          <option value="">Selecione a categoria</option>
          <option value="Cardio">Cardio</option>
          <option value="Musculação">Musculação</option>
          <option value="Funcional">Funcional</option>
          <option value="Acessórios">Acessórios</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Status
        </label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        >
          <option value="Funcionando">Funcionando</option>
          <option value="Manutenção">Manutenção</option>
          <option value="Quebrado">Quebrado</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Última Manutenção
        </label>
        <Input
          type="date"
          name="lastMaintenance"
          value={formData.lastMaintenance}
          onChange={handleChange}
        />
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <Button type="button" onClick={onCancel} variant="secondary">
          Cancelar
        </Button>
        <Button type="submit">
          {equipment ? 'Atualizar' : 'Adicionar'}
        </Button>
      </div>
    </form>
  );
};

export default Equipamentos;