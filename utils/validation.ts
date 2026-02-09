// Validation utility functions for form fields

export interface ValidationError {
  [key: string]: string;
}

// Email validation - RFC 5322 simplified
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) && email.length <= 255;
};

// Mobile/Phone validation - 10 digits
export const validateMobile = (mobile: string): boolean => {
  const mobileRegex = /^[0-9]{10}$/;
  return mobileRegex.test(mobile.replace(/[\s\-()]/g, ''));
};

// Password validation:
// - Minimum 8 characters
// - At least one uppercase letter
// - At least one lowercase letter
// - At least one number
// - At least one special character
export const validatePassword = (password: string): boolean => {
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return passwordRegex.test(password);
};

// Full name validation
export const validateFullName = (name: string): boolean => {
  const fullNameRegex = /^[a-zA-Z\s]{2,50}$/;
  return fullNameRegex.test(name);
};

// Validate signup form
export const validateSignupForm = (formData: {
  name: string;
  mobile: string;
  email: string;
  password: string;
  confirmPassword: string;
}): { isValid: boolean; errors: ValidationError } => {
  const errors: ValidationError = {};

  // Name validation
  if (!formData.name.trim()) {
    errors.name = 'Name is required';
  } else if (!validateFullName(formData.name)) {
    errors.name = 'Name must contain only letters and spaces (2-50 characters)';
  }

  // Mobile validation
  if (!formData.mobile.trim()) {
    errors.mobile = 'Mobile number is required';
  } else if (!validateMobile(formData.mobile)) {
    errors.mobile = 'Mobile number must be 10 digits';
  }

  // Email validation
  if (!formData.email.trim()) {
    errors.email = 'Email is required';
  } else if (!validateEmail(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }

  // Password validation
  if (!formData.password) {
    errors.password = 'Password is required';
  } else if (!validatePassword(formData.password)) {
    errors.password = 'Password must be at least 8 characters with uppercase, lowercase, number, and special character (@$!%*?&)';
  }

  // Confirm password validation
  if (!formData.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password';
  } else if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// Validate login form
export const validateLoginForm = (formData: {
  email: string;
  password: string;
}): { isValid: boolean; errors: ValidationError } => {
  const errors: ValidationError = {};

  // Email validation
  if (!formData.email.trim()) {
    errors.email = 'Email is required';
  } else if (!validateEmail(formData.email)) {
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

// Additional validation for checking if email already exists
export const validateUniqueEmail = (existingEmails: string[], email: string): boolean => {
  return !existingEmails.some(e => e.toLowerCase() === email.toLowerCase());
};

