import { useState, useCallback } from 'react';
import { toast } from 'react-toastify';

export const useForm = (initialState = {}, validate = null, onSubmit = null) => {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: type === 'checkbox' ? checked : value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }

    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  }, [errors]);

  const handleArrayChange = useCallback((field, index, value) => {
    setFormData(prev => {
      const newArray = [...prev[field]];
      newArray[index] = value;
      return { ...prev, [field]: newArray };
    });
  }, []);

  const addArrayItem = useCallback((field, defaultValue = '') => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], defaultValue]
    }));
  }, []);

  const removeArrayItem = useCallback((field, index) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  }, []);

  const resetForm = useCallback(() => {
    setFormData(initialState);
    setErrors({});
  }, [initialState]);

  const setFieldValue = useCallback((name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  const validateForm = useCallback(() => {
    if (!validate) return true;
    
    const validationErrors = validate(formData);
    setErrors(validationErrors);
    
    return Object.keys(validationErrors).length === 0;
  }, [formData, validate]);

  const handleSubmit = useCallback(async (e) => {
    if (e) e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return false;
    }

    if (!onSubmit) return false;

    setIsSubmitting(true);
    try {
      const result = await onSubmit(formData);
      setIsSubmitting(false);
      return result;
    } catch (error) {
      setIsSubmitting(false);
      toast.error(error.message || 'Submission failed');
      return false;
    }
  }, [formData, validateForm, onSubmit]);

  const updateFormData = useCallback((newData) => {
    setFormData(prev => ({ ...prev, ...newData }));
  }, []);

  return {
    formData,
    errors,
    isSubmitting,
    handleChange,
    handleArrayChange,
    addArrayItem,
    removeArrayItem,
    resetForm,
    setFieldValue,
    validateForm,
    handleSubmit,
    updateFormData,
    setFormData, // For direct manipulation if needed
    setErrors, // For manual error setting
  };
};