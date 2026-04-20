import { useForm, UseFormOptions } from '../hooks/useForm';
import './../styles.css';

export interface FormFieldProps {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  className?: string;
}

export interface FormValidatorProps<T extends Record<string, any>> extends UseFormOptions<T> {
  fields: FormFieldProps[];
  submitButtonText?: string;
  formClassName?: string;
  fieldClassName?: string;
  labelClassName?: string;
  inputClassName?: string;
  errorClassName?: string;
  buttonClassName?: string;
}

export function FormValidator<T extends Record<string, any>>({
  schema,
  fields,
  onSubmit,
  debounceMs,
  submitButtonText = 'Submit',
  formClassName = '',
  fieldClassName = '',
  labelClassName = '',
  inputClassName = '',
  errorClassName = '',
  buttonClassName = '',
}: FormValidatorProps<T>) {
  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useForm<T>({ schema, onSubmit, debounceMs });

  return (
    <form className={`rfv-form-container ${formClassName}`} onSubmit={handleSubmit} noValidate>
      {fields.map((field) => (
        <div key={field.name} className={`rfv-field-group ${fieldClassName} ${field.className || ''}`}>
          <label htmlFor={field.name} className={`rfv-label ${labelClassName}`}>
            {field.label}
          </label>
          <input
            id={field.name}
            name={field.name}
            type={field.type || 'text'}
            placeholder={field.placeholder}
            value={values[field.name as keyof T] || ''}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`rfv-input ${inputClassName} ${
              touched[field.name] && errors[field.name] ? 'rfv-error' : ''
            }`}
          />
          <div
            className={`rfv-error-message ${errorClassName} ${
              touched[field.name] && errors[field.name] ? 'rfv-visible' : ''
            }`}
          >
            {touched[field.name] && errors[field.name]}
          </div>
        </div>
      ))}
      <button
        type="submit"
        disabled={isSubmitting}
        className={`rfv-submit-btn ${buttonClassName}`}
      >
        {isSubmitting ? 'Processing...' : submitButtonText}
      </button>
    </form>
  );
}
