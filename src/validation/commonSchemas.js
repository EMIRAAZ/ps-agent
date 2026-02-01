import Joi from 'joi';

/**
 * Global Reusable Validation Schemas
 * These schemas can be used across the entire application
 * for consistent validation rules
 */

/**
 * Name validation - accepts letters, spaces, hyphens, and apostrophes
 * Minimum 2 characters
 */
export const nameRequiredSchema = Joi.string()
    .min(2)
    .pattern(/^[a-zA-Z\s'-]+$/)
    .required()
    .messages({
        'string.min': 'Name must be at least 2 characters',
        'string.pattern.base': 'Name can only contain letters, spaces, hyphens, and apostrophes',
        'string.empty': 'Name is required',
        'any.required': 'Name is required',
    });

/**
 * Username validation - minimum 4 characters
 */
export const usernameRequiredSchema = Joi.string()
    .min(4)
    .required()
    .messages({
        'string.min': 'Username must be at least 4 characters',
        'string.empty': 'Username is required',
        'any.required': 'Username is required',
    });

/**
 * Password validation - 8-30 characters
 */
export const passwordRequiredSchema = Joi.string()
    .min(8)
    .max(30)
    .required()
    .messages({
        'string.min': 'Password must be at least 8 characters',
        'string.max': 'Password must not exceed 30 characters',
        'string.empty': 'Password is required',
        'any.required': 'Password is required',
    });

/**
 * Email validation - standard email format
 */
export const emailRequiredSchema = Joi.string()
    .pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
    .email({ tlds: { allow: false } })
    .required()
    .messages({
        'string.pattern.base': 'Enter a valid email address',
        'string.email': 'Enter a valid email address',
        'string.empty': 'Email is required',
        'any.required': 'Email is required',
    });

/**
 * Mobile number validation - optional
 */
export const mobileNumberOptionalSchema = Joi.string()
    .optional()
    .allow('');

/**
 * Mobile number validation - required
 */
export const mobileNumberRequiredSchema = Joi.string()
    .min(10)
    .required()
    .messages({
        'string.min': 'Mobile number must be at least 10 digits',
        'string.empty': 'Mobile number is required',
        'any.required': 'Mobile number is required',
    });

/**
 * Generic optional string
 */
export const optionalStringSchema = Joi.string()
    .trim()
    .optional()
    .allow('');

/**
 * Optional schemas (for backward compatibility)
 */
export const mobileNumberOptionSchema = mobileNumberOptionalSchema;
export const optionalString = optionalStringSchema;
