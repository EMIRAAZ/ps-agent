import Joi from 'joi';

/**
 * Import reusable validation schemas from global common schemas
 */
import {
    nameRequiredSchema,
    usernameRequiredSchema,
    passwordRequiredSchema,
    emailRequiredSchema,
    mobileNumberOptionalSchema,
    mobileNumberRequiredSchema,
    optionalStringSchema,
} from './commonSchemas';

// Re-export for backward compatibility
export {
    nameRequiredSchema,
    usernameRequiredSchema,
    passwordRequiredSchema,
    emailRequiredSchema,
};

// Legacy exports (deprecated - use imports from commonSchemas instead)
export const mobileNumberOptionSchema = mobileNumberOptionalSchema;
export const optionalString = optionalStringSchema;


/**
 * Agent Signup Validation Schema
 */
export const agentSignupSchema = Joi.object({
    name: nameRequiredSchema,
    username: usernameRequiredSchema,
    password: passwordRequiredSchema,
    confirmPassword: Joi.string()
        .required()
        .valid(Joi.ref('password'))
        .messages({
            'any.only': 'Passwords do not match',
            'any.required': 'Confirm password is required',
            'string.empty': 'Confirm password is required',
        }),
    number: mobileNumberRequiredSchema,
    languages: Joi.array()
        .items(Joi.string())
        .min(1)
        .required()
        .messages({
            'array.min': 'At least one language must be selected',
            'any.required': 'At least one language must be selected',
        }),
    country: Joi.string()
        .required()
        .messages({
            'string.empty': 'Country is required',
            'any.required': 'Country is required',
        }),
    email: emailRequiredSchema,
});

/**
 * Agent Login Validation Schema
 */
export const agentLoginSchema = Joi.object({
    username: usernameRequiredSchema,
    password: passwordRequiredSchema,
});

/**
 * Password validation criteria for UI display
 */
export const passwordCriteria = [
    {
        label: 'At least 8 characters',
        test: (pw) => pw.length >= 8,
    },
    {
        label: 'Maximum 30 characters',
        test: (pw) => pw.length <= 30,
    },
    {
        label: 'At least one uppercase letter',
        test: (pw) => /[A-Z]/.test(pw),
    },
    {
        label: 'At least one lowercase letter',
        test: (pw) => /[a-z]/.test(pw),
    },
    {
        label: 'At least one special character',
        test: (pw) => /[^A-Za-z0-9]/.test(pw),
    },
    {
        label: 'At least one digit',
        test: (pw) => /\d/.test(pw),
    },
];

// Legacy export for backward compatibility
export const registerSchema = agentSignupSchema;
