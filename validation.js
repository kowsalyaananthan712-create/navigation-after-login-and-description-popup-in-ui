"use strict";
// Server-side validation utilities
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateLoginForm = exports.validateSignupForm = exports.validateMobile = exports.validateName = exports.validatePassword = exports.validateEmail = void 0;
// Email validation
const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) && email.length <= 255;
};
exports.validateEmail = validateEmail;
// Password validation
const validatePassword = (password) => {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return passwordRegex.test(password);
};
exports.validatePassword = validatePassword;
// Name validation
const validateName = (name) => {
    const nameRegex = /^[a-zA-Z\s]{2,50}$/;
    return nameRegex.test(name);
};
exports.validateName = validateName;
// Mobile validation
const validateMobile = (mobile) => {
    const mobileRegex = /^[0-9]{10}$/;
    return mobileRegex.test(mobile);
};
exports.validateMobile = validateMobile;
// Validate signup form
const validateSignupForm = (formData) => {
    const errors = {};
    // Name validation
    if (!formData.name.trim()) {
        errors.name = 'Name is required';
    }
    else if (!(0, exports.validateName)(formData.name)) {
        errors.name = 'Name must contain only letters and spaces (2-50 characters)';
    }
    // Email validation
    if (!formData.email.trim()) {
        errors.email = 'Email is required';
    }
    else if (!(0, exports.validateEmail)(formData.email)) {
        errors.email = 'Please enter a valid email address';
    }
    // Mobile validation
    if (!formData.mobile.trim()) {
        errors.mobile = 'Mobile number is required';
    }
    else if (!(0, exports.validateMobile)(formData.mobile)) {
        errors.mobile = 'Mobile number must be exactly 10 digits';
    }
    // Password validation
    if (!formData.password) {
        errors.password = 'Password is required';
    }
    else if (!(0, exports.validatePassword)(formData.password)) {
        errors.password = 'Password must be at least 8 characters with uppercase, lowercase, number, and special character (@$!%*?&)';
    }
    // Confirm password validation
    if (!formData.confirmPassword) {
        errors.confirmPassword = 'Please confirm your password';
    }
    else if (formData.password !== formData.confirmPassword) {
        errors.confirmPassword = 'Passwords do not match';
    }
    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
};
exports.validateSignupForm = validateSignupForm;
// Validate login form
const validateLoginForm = (formData) => {
    const errors = {};
    // Email validation
    if (!formData.email.trim()) {
        errors.email = 'Email is required';
    }
    else if (!(0, exports.validateEmail)(formData.email)) {
        errors.email = 'Please enter a valid email address';
    }
    // Password validation
    if (!formData.password.trim()) {
        errors.password = 'Password is required';
    }
    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
};
exports.validateLoginForm = validateLoginForm;
//# sourceMappingURL=validation.js.map