export interface ValidationError {
    [key: string]: string;
}
export declare const validateEmail: (email: string) => boolean;
export declare const validatePassword: (password: string) => boolean;
export declare const validateName: (name: string) => boolean;
export declare const validateMobile: (mobile: string) => boolean;
export declare const validateSignupForm: (formData: {
    name: string;
    email: string;
    mobile: string;
    password: string;
    confirmPassword: string;
}) => {
    isValid: boolean;
    errors: ValidationError;
};
export declare const validateLoginForm: (formData: {
    email: string;
    password: string;
}) => {
    isValid: boolean;
    errors: ValidationError;
};
//# sourceMappingURL=validation.d.ts.map