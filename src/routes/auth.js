const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');
const { registerValidator, loginValidator } = require('../validators');

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user account
 * @access  Public
 * @body    { email, password, name, company_id? }
 */
router.post('/register', registerValidator, authController.register);

/**
 * @route   POST /api/auth/login
 * @desc    Authenticate user and return a signed JWT
 * @access  Public
 * @body    { email, password }
 */
router.post('/login', loginValidator, authController.login);

/**
 * @route   GET /api/auth/me
 * @desc    Return the profile of the currently authenticated user
 * @access  Private — requires Authorization: Bearer <token>
 */
router.get('/me', authenticate, authController.getProfile);

module.exports = router;
