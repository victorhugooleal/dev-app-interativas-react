import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useDebounce } from '../hooks/useDebounce';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import { PlusIcon, PencilIcon, TrashIcon, ClockIcon, UserGroupIcon } from '@heroicons/react/24/outline';

const Treinos = () => {
  const { state, addTraining, updateTraining, removeTraining } = useApp();
  const { trainings } = state; // Usando destructuring como em Membros
  
  const [showForm, setShowForm] = useState(false);
  const [editingTraining, setEditingTraining] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [trainingToDelete, setTrainingToDelete] = useState(null);

  const debouncedSearch = useDebounce(searchTerm, 300);

  // Filtrar seguindo exatamente o padrão de Membros
  const filteredTrainings = trainings.filter(training =>
    training.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    training.type.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    training.instructor.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const handleCreate = () => {
    setEditingTraining(null);
    setShowForm(true);
  };

  const handleEdit = (training) => {
    setEditingTraining(training);
    setShowForm(true);
  };

  const handleDelete = (training) => {
    setTrainingToDelete(training);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (trainingToDelete) {
      removeTraining(trainingToDelete.id);
      setShowDeleteModal(false);
      setTrainingToDelete(null);
    }
  };

  const handleFormSubmit = (formData) => {
    if (editingTraining) {
      updateTraining(editingTraining.id, formData);
    } else {
      addTraining(formData);
    }
    setShowForm(false);
    setEditingTraining(null);
  };

  // Função para obter cor do tipo de treino
  const getTypeColor = (type) => {
    const colors = {
      'Musculação': 'bg-purple-100 text-purple-800',
      'Cardio': 'bg-blue-100 text-blue-800',
      'Funcional': 'bg-green-100 text-green-800',
      'Pilates': 'bg-pink-100 text-pink-800',
      'Yoga': 'bg-indigo-100 text-indigo-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Treinos</h1>
        <p className="text-gray-600 mt-2">Gerencie os treinos da academia</p>
      </div>

      <div className="mb-6 flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <div className="w-full lg:w-80">
          <Input
            type="text"
            placeholder="Buscar treinos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <Button onClick={handleCreate} className="flex items-center gap-2">
          <PlusIcon className="h-5 w-5" style={{ width: '20px', height: '20px', maxWidth: '20px', maxHeight: '20px' }} />
          Criar Treino
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {filteredTrainings.length > 0 ? (
          filteredTrainings.map((training) => (
            <Card key={training.id} className="p-6">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{training.name}</h3>
                <span className={`inline-block px-2 py-1 text-xs rounded-full mt-2 ${getTypeColor(training.type)}`}>
                  {training.type}
                </span>
              </div>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <UserGroupIcon className="h-4 w-4" style={{ width: '16px', height: '16px', maxWidth: '16px', maxHeight: '16px' }} />
                  <span className="font-medium">Instrutor:</span> {training.instructor}
                </div>
                
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <ClockIcon className="h-4 w-4" style={{ width: '16px', height: '16px', maxWidth: '16px', maxHeight: '16px' }} />
                  <span className="font-medium">Duração:</span> {training.duration} min
                </div>
                
                <div className="text-sm text-gray-600">
                  <span className="font-medium">Máx. participantes:</span> {training.maxParticipants}
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t">
                <Button
                  onClick={() => handleEdit(training)}
                  variant="secondary"
                  size="sm"
                  className="flex items-center gap-1"
                >
                  <PencilIcon className="h-4 w-4" style={{ width: '16px', height: '16px', maxWidth: '16px', maxHeight: '16px' }} />
                  Editar
                </Button>
                <Button
                  onClick={() => handleDelete(training)}
                  variant="danger"
                  size="sm"
                  className="flex items-center gap-1"
                >
                  <TrashIcon className="h-4 w-4" style={{ width: '16px', height: '16px', maxWidth: '16px', maxHeight: '16px' }} />
                  Excluir
                </Button>
              </div>
            </Card>
          ))
        ) : (
          <div className="col-span-full text-center py-8">
            <p className="text-gray-500">Nenhum treino encontrado</p>
          </div>
        )}
      </div>

      {/* Modal para formulário */}
      <Modal
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          setEditingTraining(null);
        }}
        title={editingTraining ? 'Editar Treino' : 'Criar Treino'}
      >
        <TrainingForm
          training={editingTraining}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingTraining(null);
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
            Tem certeza que deseja excluir o treino <strong>{trainingToDelete?.name}</strong>?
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
const TrainingForm = ({ training, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: training?.name || '',
    type: training?.type || '',
    instructor: training?.instructor || '',
    duration: training?.duration || '',
    maxParticipants: training?.maxParticipants || ''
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
          Nome do Treino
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
          Tipo
        </label>
        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        >
          <option value="">Selecione o tipo</option>
          <option value="Musculação">Musculação</option>
          <option value="Cardio">Cardio</option>
          <option value="Funcional">Funcional</option>
          <option value="Pilates">Pilates</option>
          <option value="Yoga">Yoga</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Instrutor
        </label>
        <Input
          type="text"
          name="instructor"
          value={formData.instructor}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Duração (minutos)
        </label>
        <Input
          type="number"
          name="duration"
          value={formData.duration}
          onChange={handleChange}
          min="1"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Máximo de Participantes
        </label>
        <Input
          type="number"
          name="maxParticipants"
          value={formData.maxParticipants}
          onChange={handleChange}
          min="1"
          required
        />
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <Button type="button" onClick={onCancel} variant="secondary">
          Cancelar
        </Button>
        <Button type="submit">
          {training ? 'Atualizar' : 'Criar'}
        </Button>
      </div>
    </form>
  );
};

export default Treinos;