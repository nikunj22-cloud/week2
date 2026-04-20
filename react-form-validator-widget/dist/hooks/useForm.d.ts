import { ValidationSchema, FormErrors } from '../utils/validation';

export interface UseFormOptions<T extends Record<string, any>> {
    schema: ValidationSchema;
    onSubmit: (values: T) => void | Promise<void>;
    debounceMs?: number;
}
export declare function useForm<T extends Record<string, any>>({ schema, onSubmit, debounceMs }: UseFormOptions<T>): {
    values: T;
    errors: FormErrors;
    touched: Record<string, boolean>;
    isSubmitting: boolean;
    handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
    handleBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
    handleSubmit: (e: React.FormEvent) => Promise<void>;
    resetForm: () => void;
    setValues: import('react').Dispatch<import('react').SetStateAction<T>>;
};
