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

export const Validators = {
  required: (message = 'This field is required'): ValidationRule => ({
    validator: (val: any) => val !== undefined && val !== null && val !== '',
    message,
  }),
  email: (message = 'Invalid email address'): ValidationRule => ({
    validator: (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
    message,
  }),
  minLength: (length: number, message?: string): ValidationRule => ({
    validator: (val: string) => val ? val.length >= length : false,
    message: message || `Minimum length is ${length} characters`,
  }),
  maxLength: (length: number, message?: string): ValidationRule => ({
    validator: (val: string) => val ? val.length <= length : true,
    message: message || `Maximum length is ${length} characters`,
  }),
  pattern: (regex: RegExp, message = 'Invalid format'): ValidationRule => ({
    validator: (val: string) => regex.test(val),
    message,
  }),
};

export function validateField(value: any, rules: ValidationRule[]): string | null {
  for (const rule of rules) {
    if (!rule.validator(value)) {
      return rule.message;
    }
  }
  return null;
}
