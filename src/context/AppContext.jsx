import { createContext, useContext, useReducer } from 'react';
import { membros, instrutores, treinos, equipamentos } from '../data/mockData';

// Estado inicial da aplicação
const initialState = {
  membros: membros,
  instructors: instrutores,
  trainings: treinos,
  equipments: equipamentos,
  loading: false,
  error: null
};

// Action types usando const para evitar typos
const ACTION_TYPES = {
  // Membros
  ADD_MEMBRO: 'ADD_MEMBRO',
  UPDATE_MEMBRO: 'UPDATE_MEMBRO',
  DELETE_MEMBRO: 'DELETE_MEMBRO',
  
  // Instrutores
  ADD_INSTRUTOR: 'ADD_INSTRUTOR',
  UPDATE_INSTRUTOR: 'UPDATE_INSTRUTOR',
  DELETE_INSTRUTOR: 'DELETE_INSTRUTOR',
  
  // Treinos
  ADD_TREINO: 'ADD_TREINO',
  UPDATE_TREINO: 'UPDATE_TREINO',
  DELETE_TREINO: 'DELETE_TREINO',
  
  // Equipamentos
  ADD_EQUIPAMENTO: 'ADD_EQUIPAMENTO',
  UPDATE_EQUIPAMENTO: 'UPDATE_EQUIPAMENTO',
  DELETE_EQUIPAMENTO: 'DELETE_EQUIPAMENTO',
  
  // Estados globais
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR'
};

// Reducer usando arrow function e switch
const appReducer = (state, action) => {
  switch (action.type) {
    // Membros CRUD
    case ACTION_TYPES.ADD_MEMBRO:
      return {
        ...state, // Spread operator
        membros: [...state.membros, action.payload] // Spread para adicionar
      };
    
    case ACTION_TYPES.UPDATE_MEMBRO:
      return {
        ...state,
        membros: state.membros.map(membro => 
          membro.id === action.payload.id ? action.payload : membro
        )
      };
    
    case ACTION_TYPES.DELETE_MEMBRO:
      return {
        ...state,
        membros: state.membros.filter(membro => membro.id !== action.payload)
      };
    
    // Instrutores CRUD
    case ACTION_TYPES.ADD_INSTRUTOR:
      return {
        ...state,
        instructors: [...state.instructors, action.payload]
      };
    
    case ACTION_TYPES.UPDATE_INSTRUTOR:
      return {
        ...state,
        instructors: state.instructors.map(instructor => 
          instructor.id === action.payload.id ? action.payload : instructor
        )
      };
    
    case ACTION_TYPES.DELETE_INSTRUTOR:
      return {
        ...state,
        instructors: state.instructors.filter(instructor => instructor.id !== action.payload)
      };
    
    // Treinos CRUD
    case ACTION_TYPES.ADD_TREINO:
      return {
        ...state,
        trainings: [...state.trainings, action.payload]
      };
    
    case ACTION_TYPES.UPDATE_TREINO:
      return {
        ...state,
        trainings: state.trainings.map(training => 
          training.id === action.payload.id ? action.payload : training
        )
      };
    
    case ACTION_TYPES.DELETE_TREINO:
      return {
        ...state,
        trainings: state.trainings.filter(training => training.id !== action.payload)
      };
    
    // Equipamentos CRUD
    case ACTION_TYPES.ADD_EQUIPAMENTO:
      return {
        ...state,
        equipments: [...state.equipments, action.payload]
      };
    
    case ACTION_TYPES.UPDATE_EQUIPAMENTO:
      return {
        ...state,
        equipments: state.equipments.map(equipment => 
          equipment.id === action.payload.id ? action.payload : equipment
        )
      };
    
    case ACTION_TYPES.DELETE_EQUIPAMENTO:
      return {
        ...state,
        equipments: state.equipments.filter(equipment => equipment.id !== action.payload)
      };
    
    // Estados globais
    case ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload
      };
    
    case ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false
      };
    
    case ACTION_TYPES.CLEAR_ERROR:
      return {
        ...state,
        error: null
      };
    
    default:
      return state;
  }
};

// Criação do contexto
const AppContext = createContext();

// Provider component
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  
  // Objeto com todas as actions usando arrow functions
  const actions = {
    // Membros
    addMembro: (membro) => {
      const newMembro = { ...membro, id: Date.now() };
      dispatch({ type: ACTION_TYPES.ADD_MEMBRO, payload: newMembro });
    },
    
    updateMembro: (membro) => {
      dispatch({ type: ACTION_TYPES.UPDATE_MEMBRO, payload: membro });
    },
    
    deleteMembro: (membroId) => {
      dispatch({ type: ACTION_TYPES.DELETE_MEMBRO, payload: membroId });
    },
    
    // Instrutores
    addInstructor: (instrutor) => {
      const newInstructor = { ...instrutor, id: Date.now() };
      dispatch({ type: ACTION_TYPES.ADD_INSTRUTOR, payload: newInstructor });
    },
    
    updateInstructor: (id, instrutor) => {
      const updatedInstructor = { ...instrutor, id };
      dispatch({ type: ACTION_TYPES.UPDATE_INSTRUTOR, payload: updatedInstructor });
    },
    
    removeInstructor: (instrutorId) => {
      dispatch({ type: ACTION_TYPES.DELETE_INSTRUTOR, payload: instrutorId });
    },
    
    // Treinos
    addTraining: (treino) => {
      const newTraining = { ...treino, id: Date.now() };
      dispatch({ type: ACTION_TYPES.ADD_TREINO, payload: newTraining });
    },
    
    updateTraining: (id, treino) => {
      const updatedTraining = { ...treino, id };
      dispatch({ type: ACTION_TYPES.UPDATE_TREINO, payload: updatedTraining });
    },
    
    removeTraining: (treinoId) => {
      dispatch({ type: ACTION_TYPES.DELETE_TREINO, payload: treinoId });
    },
    
    // Equipamentos
    addEquipment: (equipamento) => {
      const newEquipment = { ...equipamento, id: Date.now() };
      dispatch({ type: ACTION_TYPES.ADD_EQUIPAMENTO, payload: newEquipment });
    },
    
    updateEquipment: (id, equipamento) => {
      const updatedEquipment = { ...equipamento, id };
      dispatch({ type: ACTION_TYPES.UPDATE_EQUIPAMENTO, payload: updatedEquipment });
    },
    
    removeEquipment: (equipamentoId) => {
      dispatch({ type: ACTION_TYPES.DELETE_EQUIPAMENTO, payload: equipamentoId });
    },
    
    // Estados globais
    setLoading: (isLoading) => {
      dispatch({ type: ACTION_TYPES.SET_LOADING, payload: isLoading });
    },
    
    setError: (error) => {
      dispatch({ type: ACTION_TYPES.SET_ERROR, payload: error });
    },
    
    clearError: () => {
      dispatch({ type: ACTION_TYPES.CLEAR_ERROR });
    }
  };
  
  return (
    <AppContext.Provider value={{ state, ...actions }}>
      {children}
    </AppContext.Provider>
  );
}

// Hook personalizado para usar o contexto
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp deve ser usado dentro do AppProvider');
  }
  return context;
}

export default AppContext;