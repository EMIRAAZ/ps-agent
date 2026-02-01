import { useState } from 'react';
import { agentLoginSchema } from '../validation/registerSchema';
import { login } from '../services/AuthService';

/**
 * Custom hook for login form logic
 * @returns {Object} - form state, handlers, and validation
 */
export const useLoginForm = () => {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
    });

    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [isPasswordHidden, setIsPasswordHidden] = useState(true);

    /**
     * Update form field value with real-time validation
     */
    const updateField = (field, value) => {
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
            case 'username':
                // Validate username length
                if (value && value.length < 4) {
                    setErrors(prev => ({ ...prev, username: 'Username must be at least 4 characters' }));
                }
                break;

            case 'password':
                // Validate password length
                if (value && value.length < 8) {
                    setErrors(prev => ({ ...prev, password: 'Password must be at least 8 characters' }));
                } else if (value && value.length > 30) {
                    setErrors(prev => ({ ...prev, password: 'Password must not exceed 30 characters' }));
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
        const { error } = agentLoginSchema.validate(formData, { abortEarly: false });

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
     * Handle login API call
     */
    const handleLogin = async () => {
        if (!validate()) {
            console.log('Validation failed', errors);
            return { success: false, error: 'Validation failed' };
        }

        setIsLoading(true);

        try {
            const result = await login(formData.username, formData.password);

            if (result.success) {
                return { success: true, data: result };
            } else {
                return {
                    success: false,
                    error: result.error,
                    errorType: getErrorType(result.error),
                };
            }
        } catch (error) {
            console.error('Login error:', error);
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
     * Check if form is valid and ready to submit
     */
    const isFormValid = () => {
        // Check if all required fields are filled
        const hasRequiredFields =
            formData.username.trim() !== '' &&
            formData.password.trim() !== '';

        // Check if there are no errors
        const hasNoErrors = Object.keys(errors).every(key => !errors[key]);

        return hasRequiredFields && hasNoErrors;
    };

    return {
        formData,
        errors,
        isLoading,
        isPasswordHidden,
        isFormValid: isFormValid(),
        updateField,
        validate,
        handleLogin,
        togglePasswordVisibility,
    };
};

/**
 * Helper function to determine error type
 */
const getErrorType = (message) => {
    if (message.toLowerCase().includes('invalid credentials') ||
        message.toLowerCase().includes('incorrect')) {
        return 'invalid_credentials';
    }
    if (message.toLowerCase().includes('not found')) {
        return 'user_not_found';
    }
    return 'unknown';
};
