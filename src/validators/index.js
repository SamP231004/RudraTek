const { body, param, query, validationResult } = require('express-validator');

// Middleware to check validation results
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      error: 'Validation failed',
      details: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};

const PROJECT_STATUSES = ['active', 'on_hold', 'completed', 'archived'];

// Auth validators
const registerValidator = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain uppercase, lowercase, and a number'),
  body('name').trim().isLength({ min: 2, max: 80 }).withMessage('Name must be 2–80 characters'),
  body('company_id')
    .optional()
    .isUUID()
    .withMessage('company_id must be a valid UUID'),
  validate,
];

const loginValidator = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
  validate,
];

// Project validators
const createProjectValidator = [
  body('title')
    .trim()
    .isLength({ min: 3, max: 120 })
    .withMessage('Title must be 3–120 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Description must be under 2000 characters'),
  body('status')
    .optional()
    .isIn(PROJECT_STATUSES)
    .withMessage(`Status must be one of: ${PROJECT_STATUSES.join(', ')}`),
  body('company_id')
    .optional()
    .isUUID()
    .withMessage('company_id must be a valid UUID'),
  validate,
];

const updateProjectValidator = [
  param('id').isUUID().withMessage('Project ID must be a valid UUID'),
  body('title')
    .optional()
    .trim()
    .isLength({ min: 3, max: 120 })
    .withMessage('Title must be 3–120 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Description must be under 2000 characters'),
  body('status')
    .optional()
    .isIn(PROJECT_STATUSES)
    .withMessage(`Status must be one of: ${PROJECT_STATUSES.join(', ')}`),
  body('company_id')
    .optional()
    .isUUID()
    .withMessage('company_id must be a valid UUID'),
  validate,
];

const projectIdValidator = [
  param('id').isUUID().withMessage('Project ID must be a valid UUID'),
  validate,
];

const listProjectsValidator = [
  query('status')
    .optional()
    .isIn(PROJECT_STATUSES)
    .withMessage(`Status must be one of: ${PROJECT_STATUSES.join(', ')}`),
  query('page').optional().isInt({ min: 1 }).toInt().withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .toInt()
    .withMessage('Limit must be between 1 and 100'),
  validate,
];

module.exports = {
  registerValidator,
  loginValidator,
  createProjectValidator,
  updateProjectValidator,
  projectIdValidator,
  listProjectsValidator,
};
