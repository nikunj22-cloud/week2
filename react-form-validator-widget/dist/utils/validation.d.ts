export type ValidationRule = {
    validator: (value: any) => boolean;
    message: string;
};
export type FieldConfig = {
    rules: ValidationRule[];
    initialValue?: any;
};
export type ValidationSchema = Record<string, FieldConfig>;
export type FormErrors = Record<string, string>;
export declare const Validators: {
    required: (message?: string) => ValidationRule;
    email: (message?: string) => ValidationRule;
    minLength: (length: number, message?: string) => ValidationRule;
    maxLength: (length: number, message?: string) => ValidationRule;
    pattern: (regex: RegExp, message?: string) => ValidationRule;
};
export declare function validateField(value: any, rules: ValidationRule[]): string | null;
