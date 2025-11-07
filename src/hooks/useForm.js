import { useState } from 'react';

// Hook para gerenciar formulários de forma simplificada
export const useForm = (initialValues = {}, validationRules = {}) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Função para lidar com mudanças nos inputs usando arrow function
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const inputValue = type === 'checkbox' ? checked : value;

    // Atualizar valores usando spread operator
    setValues(prev => ({
      ...prev,
      [name]: inputValue
    }));

    // Limpar erro quando usuário começar a digitar
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Função para marcar campo como tocado usando arrow function
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));

    // Validar campo específico se houver regras
    if (validationRules[name]) {
      validateField(name, values[name]);
    }
  };

  // Função para validar um campo específico usando arrow function
  const validateField = (fieldName, fieldValue) => {
    const rules = validationRules[fieldName];
    if (!rules) return true;

    let error = '';

    // Verificar se é obrigatório
    if (rules.required && (!fieldValue || fieldValue.toString().trim() === '')) {
      error = rules.required;
    }
    // Verificar comprimento mínimo
    else if (rules.minLength && fieldValue.length < rules.minLength) {
      error = `Deve ter pelo menos ${rules.minLength} caracteres`;
    }
    // Verificar padrão (regex)
    else if (rules.pattern && !rules.pattern.test(fieldValue)) {
      error = rules.patternMessage || 'Formato inválido';
    }
    // Validação customizada
    else if (rules.custom && !rules.custom(fieldValue)) {
      error = rules.customMessage || 'Valor inválido';
    }

    setErrors(prev => ({
      ...prev,
      [fieldName]: error
    }));

    return !error;
  };

  // Função para validar todos os campos usando arrow function
  const validateForm = () => {
    const newErrors = {};
    let isValid = true;

    // Iterar por todas as regras de validação
    Object.keys(validationRules).forEach(fieldName => {
      const fieldValue = values[fieldName] || '';
      if (!validateField(fieldName, fieldValue)) {
        isValid = false;
      }
    });

    return isValid;
  };

  // Função para resetar formulário usando arrow function
  const reset = (newValues = initialValues) => {
    setValues(newValues);
    setErrors({});
    setTouched({});
  };

  // Função para setar valores programaticamente usando arrow function
  const setFieldValue = (fieldName, fieldValue) => {
    setValues(prev => ({
      ...prev,
      [fieldName]: fieldValue
    }));
  };

  // Função para setar erro manualmente usando arrow function
  const setFieldError = (fieldName, error) => {
    setErrors(prev => ({
      ...prev,
      [fieldName]: error
    }));
  };

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateForm,
    reset,
    setFieldValue,
    setFieldError,
    // Helper para verificar se formulário é válido
    isValid: Object.keys(errors).length === 0,
    // Helper para verificar se campo específico tem erro
    hasError: (fieldName) => !!(errors[fieldName] && touched[fieldName])
  };
};