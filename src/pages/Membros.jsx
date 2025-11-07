import { useState } from 'react';
import Card from '../components/ui/Card';
import Table from '../components/ui/Table';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import ConfirmDelete from '../components/ui/ConfirmDelete';
import MemberForm from '../components/forms/MemberForm';
import { useApp } from '../context/AppContext';
import { usePagination } from '../hooks/usePagination';
import { useDebounce } from '../hooks/useDebounce';

const Membros = () => {
  // Usar o hook personalizado para acessar o estado global
  const { state, addMembro, updateMembro, deleteMembro } = useApp();
  const { membros } = state; // Destructuring do estado
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState(null);
  const [editingMember, setEditingMember] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Usar hook de debounce para otimizar busca
  const debouncedSearchTerm = useDebounce(searchTerm, 300);
  
  // Filtrar membros com base na busca usando arrow function
  const filteredMembros = membros.filter(membro =>
    membro.nome.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
    membro.email.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
    membro.cpf.includes(debouncedSearchTerm)
  );
  
  // Usar hook de paginação
  const {
    currentPage,
    totalPages,
    paginatedData,
    goToPage,
    goToNextPage,
    goToPreviousPage,
    hasNextPage,
    hasPreviousPage,
    pageInfo
  } = usePagination(filteredMembros, 5); // 5 itens por página

  // Headers da tabela
  const headers = ['Nome', 'CPF', 'Email', 'Telefone', 'Plano', 'Status'];

  // Preparar dados para a tabela (removendo o ID)
  const tableData = paginatedData.map(({ id, dataMatricula, ...membro }) => membro);

  // Ações da tabela
  const actions = [
    {
      label: 'Editar',
      color: 'blue',
      onClick: (membro) => {
        // Encontrar membro original com ID usando arrow function e find
        const originalMember = filteredMembros.find(m => 
          m.nome === membro.nome && m.cpf === membro.cpf
        );
        setEditingMember(originalMember);
        setIsModalOpen(true);
      }
    },
    {
      label: 'Excluir',
      color: 'red',
      onClick: (membro) => {
        // Encontrar membro original usando arrow function
        const originalMember = filteredMembros.find(m => 
          m.nome === membro.nome && m.cpf === membro.cpf
        );
        setMemberToDelete(originalMember);
        setIsDeleteModalOpen(true);
      }
    }
  ];

  // Função para adicionar novo membro usando arrow function
  const handleAddMembro = () => {
    setEditingMember(null);
    setIsModalOpen(true);
  };

  // Função para salvar membro usando arrow function e Context actions
  const handleSaveMembro = (dadosMembro) => {
    if (editingMember) {
      // Editar membro existente usando Context action
      updateMembro({ ...dadosMembro, id: editingMember.id });
      console.log(`Membro ${dadosMembro.nome} atualizado com sucesso!`);
    } else {
      // Adicionar novo membro usando Context action
      addMembro({ ...dadosMembro, id: Date.now() });
      console.log(`Membro ${dadosMembro.nome} adicionado com sucesso!`);
    }
    
    setIsModalOpen(false);
    setEditingMember(null);
  };

  // Função para confirmar exclusão usando arrow function e Context action
  const handleConfirmDelete = () => {
    deleteMembro(memberToDelete.id);
    setIsDeleteModalOpen(false);
    
    // Template literal para mensagem de sucesso
    console.log(`Membro ${memberToDelete.nome} excluído com sucesso!`);
    setMemberToDelete(null);
  };

  // Função para cancelar usando arrow function
  const handleCancel = () => {
    setIsModalOpen(false);
    setEditingMember(null);
  };

  // Função para cancelar exclusão usando arrow function
  const handleCancelDelete = () => {
    setIsDeleteModalOpen(false);
    setMemberToDelete(null);
  };

  // Handler para busca usando arrow function
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    // Reset pagination quando buscar
    goToPage(1);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Membros</h1>
          <p className="mt-2 text-gray-600">
            {/* Template literal para mostrar total */}
            {`Gerencie os ${membros.length} membros da academia`}
          </p>
        </div>
        <Button onClick={handleAddMembro}>
          Adicionar Membro
        </Button>
      </div>

      {/* Barra de busca */}
      <Card className="mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Buscar por nome, email ou CPF..."
              value={searchTerm}
              onChange={handleSearch}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="text-sm text-gray-500">
            {/* Template literal para contagem */}
            {`${filteredMembros.length} de ${membros.length} membros`}
          </div>
        </div>
      </Card>

      <Card>
        <Table 
          headers={headers}
          data={tableData}
          actions={actions}
        />
        
        {/* Controles de paginação */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
            <div className="text-sm text-gray-700">
              {pageInfo}
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={goToPreviousPage}
                disabled={!hasPreviousPage}
              >
                Anterior
              </Button>
              
              {/* Números das páginas */}
              <div className="flex space-x-1">
                {Array.from({ length: totalPages }, (_, index) => (
                  <button
                    key={index + 1}
                    onClick={() => goToPage(index + 1)}
                    className={`px-3 py-1 text-sm rounded ${
                      currentPage === index + 1
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={goToNextPage}
                disabled={!hasNextPage}
              >
                Próxima
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Modal para criar/editar membro */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCancel}
        title={editingMember ? "Editar Membro" : "Adicionar Novo Membro"}
        size="md"
      >
        <MemberForm
          onSubmit={handleSaveMembro}
          onCancel={handleCancel}
          initialData={editingMember || {}}
        />
      </Modal>

      {/* Modal de confirmação para exclusão */}
      <ConfirmDelete
        isOpen={isDeleteModalOpen}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        itemName={memberToDelete?.nome || ''}
        itemType="o membro"
      />
    </div>
  );
};

export default Membros;