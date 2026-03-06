import { useState } from 'react';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';
import { API_URL } from '../services/ApiClient';
import { registerSchema } from '../validation/registerSchema';
import { login } from '../services/AuthService';

/**
 * Custom hook for registration form logic
 * @returns {Object} - form state, handlers, and validation
 */
export const useRegisterForm = () => {
    const navigation = useNavigation();
    const [formData, setFormData] = useState({
        name: 'nihad',
        username: 'nihad',
        email: 'example@gmail.com',
        number: '232332332322',
        country: 'ddfdfffffd',
        languages: [],
        password: 'Nihad@123#',
        confirmPassword: 'Nihad@123#',
    });

    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [isPasswordHidden, setIsPasswordHidden] = useState(true);
    const [isConfirmPasswordHidden, setIsConfirmPasswordHidden] = useState(true);

    /**
     * Update form field value with real-time validation
     */
    const updateField = (field, value) => {
        // Enforce lowercase for username
        if (field === 'username') {
            value = value.toLowerCase();
        }

        const updatedFormData = { ...formData, [field]: value };
        setFormData(updatedFormData);

        // Real-time validation for specific fields
        validateField(field, value, updatedFormData);
    };

    /**
     * Validate a single field in real-time
     */
    const validateField = (field, value, currentFormData) => {
        // Clear error first
        setErrors(prev => ({ ...prev, [field]: '' }));

        // Perform field-specific validation
        switch (field) {
            case 'confirmPassword':
                // Validate if passwords match
                if (value && currentFormData.password !== value) {
                    setErrors(prev => ({ ...prev, confirmPassword: 'Passwords do not match' }));
                }
                break;

            case 'password':
                // Validate password length
                if (value && value.length < 8) {
                    setErrors(prev => ({ ...prev, password: 'Password must be at least 8 characters' }));
                } else if (value && value.length > 30) {
                    setErrors(prev => ({ ...prev, password: 'Password must not exceed 30 characters' }));
                }
                // Also re-validate confirmPassword if it exists
                if (currentFormData.confirmPassword && currentFormData.confirmPassword !== value) {
                    setErrors(prev => ({ ...prev, confirmPassword: 'Passwords do not match' }));
                } else if (currentFormData.confirmPassword && currentFormData.confirmPassword === value) {
                    setErrors(prev => ({ ...prev, confirmPassword: '' }));
                }
                break;

            case 'email':
                // Validate email format
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (value && !emailPattern.test(value)) {
                    setErrors(prev => ({ ...prev, email: 'Enter a valid email address' }));
                }
                break;

            case 'username':
                // Validate username length
                if (value && value.length < 4) {
                    setErrors(prev => ({ ...prev, username: 'Username must be at least 4 characters' }));
                }
                break;

            case 'name':
                // Validate name format and length
                const namePattern = /^[a-zA-Z\s'-]+$/;
                if (value && value.length < 2) {
                    setErrors(prev => ({ ...prev, name: 'Name must be at least 2 characters' }));
                } else if (value && !namePattern.test(value)) {
                    setErrors(prev => ({ ...prev, name: 'Name can only contain letters, spaces, hyphens, and apostrophes' }));
                }
                break;

            default:
                break;
        }
    };

    /**
     * Validate form using Joi schema
     */
    const validate = () => {
        const { error } = registerSchema.validate(formData, { abortEarly: false });

        if (error) {
            const newErrors = {};
            error.details.forEach(detail => {
                newErrors[detail.path[0]] = detail.message;
            });
            setErrors(newErrors);
            return false;
        }

        setErrors({});
        return true;
    };

    /**
     * Handle registration API call
     */
    const handleRegister = async () => {
        if (!validate()) {
            console.log('Validation failed', errors);
            return { success: false, error: 'Validation failed' };
        }

        setIsLoading(true);

        try {
            const payload = {
                name: formData.name,
                username: formData.username,
                email: formData.email,
                password: formData.password,
                languages: formData.languages,
            };

            console.log('payload', payload)

            // Add optional fields only if they have values
            if (formData.country) {
                payload.country = formData.country;
            }
            if (formData.number) {
                payload.number = formData.number;
            }

            console.log('Sending payload:', payload, API_URL);

            const response = await axios.post(`${API_URL}/auth/user/signup`, payload);

            console.log('Registration successful:', response.data);

            // Return success without auto-login
            return { success: true, data: response.data, autoLogin: false };

            /* Auto-login disabled as per user request
            // Auto-login after registration
            const loginResult = await login(formData.username, formData.password);

            if (loginResult.success) {
                return { success: true, data: loginResult, autoLogin: true };
            }

            return { success: true, data: response.data, autoLogin: false };
            */
        } catch (error) {
            console.error('Registration error:', error.response?.data || error.message);

            // Return structured error for handling in component
            if (error.response?.data?.message) {
                return {
                    success: false,
                    error: error.response.data.message,
                    errorType: getErrorType(error.response.data.message),
                };
            }

            return {
                success: false,
                error: 'An unexpected error occurred. Please try again.',
                errorType: 'unknown',
            };
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Toggle password visibility
     */
    const togglePasswordVisibility = () => {
        setIsPasswordHidden(prev => !prev);
    };

    /**
     * Toggle confirm password visibility
     */
    const toggleConfirmPasswordVisibility = () => {
        setIsConfirmPasswordHidden(prev => !prev);
    };

    /**
     * Check if form is valid and ready to submit
     */
    const isFormValid = () => {
        // Check if all required fields are filled
        const hasRequiredFields =
            formData.name.trim() !== '' &&
            formData.username.trim() !== '' &&
            formData.email.trim() !== '' &&
            formData.password.trim() !== '' &&
            formData.confirmPassword.trim() !== '' &&
            formData.languages.length > 0;

        // Check if there are no errors
        const hasNoErrors = Object.keys(errors).every(key => !errors[key]);

        // Check if passwords match
        const passwordsMatch = formData.password === formData.confirmPassword;

        return hasRequiredFields && hasNoErrors && passwordsMatch;
    };

    /**
     * Validate specific fields for step progression
     * @param {Array} fieldsToValidate - Array of field names to validate
     * @returns {boolean} - true if all specified fields are valid
     */
    const validateSteps = (fieldsToValidate) => {
        const { error } = registerSchema.validate(formData, { abortEarly: false });
        let isValid = true;
        const newErrors = { ...errors };

        // Clear existing errors for the fields we are validating
        fieldsToValidate.forEach(field => {
            delete newErrors[field];
        });

        if (error) {
            error.details.forEach(detail => {
                const path = detail.path[0];
                if (fieldsToValidate.includes(path)) {
                    newErrors[path] = detail.message;
                    isValid = false;
                }
            });
        }

        setErrors(newErrors);
        return isValid;
    };

    return {
        formData,
        errors,
        isLoading,
        isPasswordHidden,
        isConfirmPasswordHidden,
        isFormValid: isFormValid(),
        updateField,
        validate,
        validateSteps, // Export new function
        handleRegister,
        togglePasswordVisibility,
        toggleConfirmPasswordVisibility,
    };
};

/**
 * Helper function to determine error type
 */
const getErrorType = (message) => {
    if (message === 'Username is already in use') {
        return 'username_exists';
    }
    if (message === 'Email is already in use') {
        return 'email_exists';
    }
    return 'unknown';
};
