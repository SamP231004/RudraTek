const authService = require('../services/authService');

/**
 * POST /api/auth/register
 * Creates a new user account and returns a JWT token.
 */
const register = async (req, res, next) => {
  try {
    const { email, password, name, company_id } = req.body;
    const { user, token } = await authService.register({ email, password, name, company_id });

    return res.status(201).json({
      success: true,
      message: 'Account created successfully.',
      data: { user, token },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/auth/login
 * Validates credentials and returns a signed JWT token.
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { user, token } = await authService.login({ email, password });

    return res.status(200).json({
      success: true,
      message: 'Login successful.',
      data: { user, token },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/auth/me
 * Returns the profile of the currently authenticated user.
 * Requires a valid Bearer token in the Authorization header.
 */
const getProfile = async (req, res, next) => {
  try {
    const user = await authService.getProfile(req.user.id);
    return res.status(200).json({ success: true, data: { user } });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login, getProfile };
