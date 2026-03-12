const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const supabase = require('../config/supabase');
const { AppError } = require('../middleware/errorHandler');

const SALT_ROUNDS = 12;

const generateToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      company_id: user.company_id || null,
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

const register = async ({ email, password, name, company_id }) => {
  // Check if email already exists
  const { data: existing } = await supabase
    .from('users')
    .select('id')
    .eq('email', email)
    .maybeSingle();

  if (existing) {
    throw new AppError('Email already registered.', 409);
  }

  const password_hash = await bcrypt.hash(password, SALT_ROUNDS);

  const { data: user, error } = await supabase
    .from('users')
    .insert({ email, password_hash, name, company_id: company_id || null })
    .select('id, email, name, company_id, created_at')
    .single();

  if (error) throw new AppError(error.message, 500);

  const token = generateToken(user);
  return { user, token };
};

const login = async ({ email, password }) => {
  const { data: user, error } = await supabase
    .from('users')
    .select('id, email, name, company_id, password_hash, created_at')
    .eq('email', email)
    .maybeSingle();

  if (error || !user) {
    throw new AppError('Invalid email or password.', 401);
  }

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    throw new AppError('Invalid email or password.', 401);
  }

  const { password_hash, ...safeUser } = user;
  const token = generateToken(safeUser);
  return { user: safeUser, token };
};

const getProfile = async (userId) => {
  const { data: user, error } = await supabase
    .from('users')
    .select('id, email, name, company_id, created_at')
    .eq('id', userId)
    .single();

  if (error || !user) throw new AppError('User not found.', 404);
  return user;
};

module.exports = { register, login, getProfile };
