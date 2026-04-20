import { UseFormOptions } from '../hooks/useForm';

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
export declare function FormValidator<T extends Record<string, any>>({ schema, fields, onSubmit, debounceMs, submitButtonText, formClassName, fieldClassName, labelClassName, inputClassName, errorClassName, buttonClassName, }: FormValidatorProps<T>): import("react/jsx-runtime").JSX.Element;
