/**
 * Validation utilities for task manager
 */

/**
 * Validates email format
 * @param {string} email 
 * @returns {boolean}
 */
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validates password strength (min 6 characters)
 * @param {string} password 
 * @returns {boolean}
 */
const validatePassword = (password) => {
  return password && password.length >= 6;
};

/**
 * Validates task title
 * @param {string} title 
 * @returns {boolean}
 */
const validateTaskTitle = (title) => {
  return title && title.trim().length > 0 && title.trim().length <= 200;
};

/**
 * Validates task priority
 * @param {string} priority 
 * @returns {boolean}
 */
const validatePriority = (priority) => {
  const validPriorities = ['low', 'medium', 'high'];
  return validPriorities.includes(priority?.toLowerCase());
};

module.exports = {
  validateEmail,
  validatePassword,
  validateTaskTitle,
  validatePriority
};