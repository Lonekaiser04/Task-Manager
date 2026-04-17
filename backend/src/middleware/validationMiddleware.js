const { body, param, query } = require('express-validator');

/**
 * Validation rules for user registration
 */
const validateRegister = [
    body('name')
        .trim()
        .notEmpty().withMessage('Name is required')
        .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters')
        .matches(/^[a-zA-Z\s]+$/).withMessage('Name can only contain letters and spaces'),
    
    body('email')
        .trim()
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Please provide a valid email')
        .normalizeEmail(),
    
    body('password')
        .notEmpty().withMessage('Password is required')
        .isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
        .matches(/^(?=.*[A-Za-z])(?=.*\d)/).withMessage('Password must contain at least one letter and one number')
];

/**
 * Validation rules for user login
 */
const validateLogin = [
    body('email')
        .trim()
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Please provide a valid email')
        .normalizeEmail(),
    
    body('password')
        .notEmpty().withMessage('Password is required')
];

/**
 * Validation rules for creating/updating tasks
 */
const validateTask = [
    body('title')
        .trim()
        .notEmpty().withMessage('Task title is required')
        .isLength({ min: 3, max: 100 }).withMessage('Title must be between 3 and 100 characters'),
    
    body('description')
        .trim()
        .notEmpty().withMessage('Task description is required')
        .isLength({ min: 5, max: 1000 }).withMessage('Description must be between 5 and 1000 characters'),
    
    body('status')
        .optional()
        .isIn(['pending', 'in-progress', 'completed']).withMessage('Invalid status value'),
    
    body('priority')
        .optional()
        .isIn(['low', 'medium', 'high']).withMessage('Invalid priority value'),
    
    body('dueDate')
        .optional()
        .isISO8601().withMessage('Invalid date format')
        .custom(value => {
            if (new Date(value) < new Date()) {
                throw new Error('Due date must be in the future');
            }
            return true;
        })
];

/**
 * Validation for password change
 */
const validatePasswordChange = [
    body('currentPassword')
        .notEmpty().withMessage('Current password is required'),
    
    body('newPassword')
        .notEmpty().withMessage('New password is required')
        .isLength({ min: 6 }).withMessage('New password must be at least 6 characters')
        .matches(/^(?=.*[A-Za-z])(?=.*\d)/).withMessage('Password must contain at least one letter and one number')
];

/**
 * Validation for ID parameters
 */
const validateId = [
    param('id')
        .isMongoId().withMessage('Invalid ID format')
];

module.exports = {
    validateRegister,
    validateLogin,
    validateTask,
    validatePasswordChange,
    validateId
};