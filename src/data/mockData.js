// Mock data para o sistema de academia
export const membros = [
  {
    id: 1,
    nome: "João Silva",
    cpf: "123.456.789-01",
    email: "joao.silva@email.com",
    telefone: "(11) 99999-1234",
    plano: "Premium",
    dataMatricula: "2024-01-15",
    status: "Ativo"
  },
  {
    id: 2,
    nome: "Maria Santos",
    cpf: "987.654.321-09",
    email: "maria.santos@email.com",
    telefone: "(11) 88888-5678",
    plano: "Básico",
    dataMatricula: "2024-02-20",
    status: "Ativo"
  },
  {
    id: 3,
    nome: "Pedro Oliveira",
    cpf: "456.789.123-45",
    email: "pedro.oliveira@email.com",
    telefone: "(11) 77777-9012",
    plano: "Premium",
    dataMatricula: "2024-03-10",
    status: "Inativo"
  }
];

export const instrutores = [
  {
    id: 1,
    name: "Carlos Mendes",
    specialty: "Musculação",
    phone: "(11) 99988-7766",
    email: "carlos.mendes@academia.com",
    availableHours: "Segunda a Sexta 6h-20h"
  },
  {
    id: 2,
    name: "Ana Costa",
    specialty: "Pilates",
    phone: "(11) 88877-6655",
    email: "ana.costa@academia.com",
    availableHours: "Segunda a Sexta 8h-19h"
  }
];

export const treinos = [
  {
    id: 1,
    name: "Treino de Força",
    instructor: "Carlos Mendes",
    type: "Musculação",
    duration: "60",
    maxParticipants: "8"
  },
  {
    id: 2,
    name: "Pilates Matinal",
    instructor: "Ana Costa",
    type: "Pilates",
    duration: "45",
    maxParticipants: "12"
  }
];

export const equipamentos = [
  {
    id: 1,
    name: "Esteira Ergométrica",
    category: "Cardio",
    status: "Funcionando",
    lastMaintenance: "2024-10-15"
  },
  {
    id: 2,
    name: "Banco Supino",
    category: "Musculação",
    status: "Manutenção",
    lastMaintenance: "2024-11-01"
  }
];