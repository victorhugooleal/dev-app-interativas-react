import { useState } from 'react';
import Input from '../ui/Input';
import Button from '../ui/Button';

const MemberForm = ({ onSubmit, onCancel, initialData = {} }) => {
  const [formData, setFormData] = useState({
    nome: initialData.nome || '',
    cpf: initialData.cpf || '',
    email: initialData.email || '',
    telefone: initialData.telefone || '',
    plano: initialData.plano || 'Básico',
    status: initialData.status || 'Ativo'
  });

  const [errors, setErrors] = useState({});

  // Usando arrow function para handle change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,  // Spread operator
      [name]: value
    }));
    
    // Limpar erro quando usuário começar a digitar
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Validação simples usando arrow function
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.nome.trim()) {
      newErrors.nome = 'Nome é obrigatório';
    }
    
    if (!formData.cpf.trim()) {
      newErrors.cpf = 'CPF é obrigatório';
    } else if (formData.cpf.length < 11) {
      newErrors.cpf = 'CPF deve ter 11 dígitos';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email é obrigatório';
    } else if (!formData.email.includes('@')) {
      newErrors.email = 'Email inválido';
    }
    
    if (!formData.telefone.trim()) {
      newErrors.telefone = 'Telefone é obrigatório';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit usando arrow function
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Template literal para ID único
      const memberData = {
        ...formData,
        id: Date.now(),
        dataMatricula: new Date().toISOString().split('T')[0]
      };
      
      onSubmit(memberData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Nome Completo"
        name="nome"
        value={formData.nome}
        onChange={handleChange}
        error={errors.nome}
        required
        placeholder="Digite o nome completo"
      />
      
      <Input
        label="CPF"
        name="cpf"
        value={formData.cpf}
        onChange={handleChange}
        error={errors.cpf}
        required
        placeholder="000.000.000-00"
        maxLength={14}
      />
      
      <Input
        label="Email"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        required
        placeholder="email@exemplo.com"
      />
      
      <Input
        label="Telefone"
        name="telefone"
        value={formData.telefone}
        onChange={handleChange}
        error={errors.telefone}
        required
        placeholder="(11) 99999-9999"
      />
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Plano *
        </label>
        <select
          name="plano"
          value={formData.plano}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        >
          <option value="Básico">Básico</option>
          <option value="Premium">Premium</option>
          <option value="VIP">VIP</option>
        </select>
      </div>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Status *
        </label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        >
          <option value="Ativo">Ativo</option>
          <option value="Inativo">Inativo</option>
        </select>
      </div>
      
      <div className="flex space-x-3 pt-4">
        <Button type="submit" variant="primary">
          Salvar Membro
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  );
};

export default MemberForm;