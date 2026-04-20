import { useState, useCallback } from 'react';
import { ValidationSchema, FormErrors, validateField } from '../utils/validation';
import { debounce } from '../utils/debouncethrottle';
import { deepClone } from '../utils/polyfills';

export interface UseFormOptions<T extends Record<string, any>> {
  schema: ValidationSchema;
  onSubmit: (values: T) => void | Promise<void>;
  debounceMs?: number;
}

export function useForm<T extends Record<string, any>>({ schema, onSubmit, debounceMs = 300 }: UseFormOptions<T>) {
  // Initialize values
  const initialValues = Object.keys(schema).reduce((acc, key) => {
    acc[key as keyof T] = schema[key].initialValue ?? '';
    return acc;
  }, {} as T);

  const [values, setValues] = useState<T>(deepClone(initialValues));
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateFieldWrapper = useCallback((name: string, value: any) => {
    const fieldRule = schema[name]?.rules || [];
    const errorMsg = validateField(value, fieldRule);
    
    setErrors((prev) => {
      const newErrors = { ...prev };
      if (errorMsg) {
        newErrors[name] = errorMsg;
      } else {
        delete newErrors[name];
      }
      return newErrors;
    });
  }, [schema]);

  const validateDebounced = useCallback(
    debounce((name: string, value: any) => {
      validateFieldWrapper(name, value);
    }, debounceMs),
    [validateFieldWrapper, debounceMs]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    let finalValue = value;
    
    if (type === 'checkbox' && e.target instanceof HTMLInputElement) {
      finalValue = e.target.checked as any;
    }

    setValues((prev) => ({ ...prev, [name]: finalValue }));
    
    // We only want to trigger validation if the field has been touched before or we debounce it
    validateDebounced(name, finalValue);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    validateFieldWrapper(name, value);
  };

  const validateAll = (): boolean => {
    let isValid = true;
    const newErrors: FormErrors = {};
    for (const key in schema) {
      const errorMsg = validateField(values[key], schema[key].rules || []);
      if (errorMsg) {
        newErrors[key] = errorMsg;
        isValid = false;
      }
    }
    setErrors(newErrors);
    
    const allTouched = Object.keys(schema).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {} as Record<string, boolean>);
    setTouched(allTouched);
    
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateAll()) {
      setIsSubmitting(true);
      try {
        await onSubmit(values);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const resetForm = useCallback(() => {
    setValues(deepClone(initialValues));
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  }, [initialValues]);

  return {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
    setValues
  };
}
