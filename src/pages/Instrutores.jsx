import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useDebounce } from '../hooks/useDebounce';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

const InstrutoresFixed = () => {
  const { state, addInstructor, updateInstructor, removeInstructor } = useApp();
  const { instructors } = state; // Usando destructuring como em Membros
  
  const [showForm, setShowForm] = useState(false);
  const [editingInstructor, setEditingInstructor] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [instructorToDelete, setInstructorToDelete] = useState(null);

  const debouncedSearch = useDebounce(searchTerm, 300);

  // Filtrar seguindo exatamente o padrão de Membros
  const filteredInstructors = instructors.filter(instructor =>
    instructor.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    instructor.specialty.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    instructor.email.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const handleCreate = () => {
    setEditingInstructor(null);
    setShowForm(true);
  };

  const handleEdit = (instructor) => {
    setEditingInstructor(instructor);
    setShowForm(true);
  };

  const handleDelete = (instructor) => {
    setInstructorToDelete(instructor);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (instructorToDelete) {
      removeInstructor(instructorToDelete.id);
      setShowDeleteModal(false);
      setInstructorToDelete(null);
    }
  };

  const handleFormSubmit = (formData) => {
    if (editingInstructor) {
      updateInstructor(editingInstructor.id, formData);
    } else {
      addInstructor(formData);
    }
    setShowForm(false);
    setEditingInstructor(null);
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Instrutores</h1>
        <p className="text-gray-600 mt-2">Gerencie os instrutores da academia</p>
      </div>

      <div className="mb-6 flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <div className="w-full lg:w-80">
          <Input
            type="text"
            placeholder="Buscar instrutores..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <Button onClick={handleCreate} className="flex items-center gap-2">
          <PlusIcon className="h-5 w-5" />
          Adicionar Instrutor
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {filteredInstructors.length > 0 ? (
          filteredInstructors.map((instructor) => (
            <Card key={instructor.id} className="p-6">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{instructor.name}</h3>
                <span className="inline-block px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full mt-2">
                  {instructor.specialty}
                </span>
              </div>
              
              <div className="space-y-2 mb-4 text-sm text-gray-600">
                <div>
                  <span className="font-medium">Email:</span> {instructor.email}
                </div>
                <div>
                  <span className="font-medium">Telefone:</span> {instructor.phone}
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t">
                <Button
                  onClick={() => handleEdit(instructor)}
                  variant="secondary"
                  size="sm"
                  className="flex items-center gap-1"
                >
                  <PencilIcon className="h-4 w-4" />
                  Editar
                </Button>
                <Button
                  onClick={() => handleDelete(instructor)}
                  variant="danger"
                  size="sm"
                  className="flex items-center gap-1"
                >
                  <TrashIcon className="h-4 w-4" />
                  Excluir
                </Button>
              </div>
            </Card>
          ))
        ) : (
          <div className="col-span-full text-center py-8">
            <p className="text-gray-500">Nenhum instrutor encontrado</p>
          </div>
        )}
      </div>

      {/* Modal para formulário */}
      <Modal
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          setEditingInstructor(null);
        }}
        title={editingInstructor ? 'Editar Instrutor' : 'Adicionar Instrutor'}
      >
        <InstructorForm
          instructor={editingInstructor}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingInstructor(null);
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
            Tem certeza que deseja excluir o instrutor <strong>{instructorToDelete?.name}</strong>?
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

// Componente de formulário simplificado
const InstructorForm = ({ instructor, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: instructor?.name || '',
    specialty: instructor?.specialty || '',
    email: instructor?.email || '',
    phone: instructor?.phone || ''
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
          Especialidade
        </label>
        <Input
          type="text"
          name="specialty"
          value={formData.specialty}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <Input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Telefone
        </label>
        <Input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <Button type="button" onClick={onCancel} variant="secondary">
          Cancelar
        </Button>
        <Button type="submit">
          {instructor ? 'Atualizar' : 'Criar'}
        </Button>
      </div>
    </form>
  );
};

export default InstrutoresFixed;