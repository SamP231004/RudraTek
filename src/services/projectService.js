const supabase = require('../config/supabase');
const { AppError } = require('../middleware/errorHandler');

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;

/**
 * Fetch projects scoped to the requesting user.
 * Supports filtering by status and pagination.
 */
const listProjects = async ({ userId, companyId, status, page, limit }) => {
  const currentPage = page || DEFAULT_PAGE;
  const currentLimit = limit || DEFAULT_LIMIT;
  const from = (currentPage - 1) * currentLimit;
  const to = from + currentLimit - 1;

  let query = supabase
    .from('projects')
    .select('*', { count: 'exact' })
    .eq('owner_id', userId)
    .order('created_at', { ascending: false })
    .range(from, to);

  // Optional tenant scoping
  if (companyId) {
    query = query.eq('company_id', companyId);
  }

  if (status) {
    query = query.eq('status', status);
  }

  const { data, error, count } = await query;
  if (error) throw new AppError(error.message, 500);

  return {
    projects: data,
    pagination: {
      page: currentPage,
      limit: currentLimit,
      total: count,
      totalPages: Math.ceil(count / currentLimit),
    },
  };
};

const getProjectById = async ({ id, userId }) => {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw new AppError(error.message, 500);
  if (!data) throw new AppError('Project not found.', 404);

  // Ownership check
  if (data.owner_id !== userId) {
    throw new AppError('You do not have permission to view this project.', 403);
  }

  return data;
};

const createProject = async ({ userId, companyId, title, description, status }) => {
  const { data, error } = await supabase
    .from('projects')
    .insert({
      title,
      description: description || null,
      status: status || 'active',
      owner_id: userId,
      company_id: companyId || null,
    })
    .select()
    .single();

  if (error) throw new AppError(error.message, 500);
  return data;
};

const updateProject = async ({ id, userId, updates }) => {
  // First verify ownership
  const { data: existing, error: fetchError } = await supabase
    .from('projects')
    .select('owner_id')
    .eq('id', id)
    .maybeSingle();

  if (fetchError) throw new AppError(fetchError.message, 500);
  if (!existing) throw new AppError('Project not found.', 404);
  if (existing.owner_id !== userId) {
    throw new AppError('You do not have permission to modify this project.', 403);
  }

  // Whitelist updatable fields
  const allowedFields = ['title', 'description', 'status', 'company_id'];
  const sanitized = Object.fromEntries(
    Object.entries(updates).filter(([k]) => allowedFields.includes(k))
  );

  if (Object.keys(sanitized).length === 0) {
    throw new AppError('No valid fields to update.', 400);
  }

  const { data, error } = await supabase
    .from('projects')
    .update({ ...sanitized, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw new AppError(error.message, 500);
  return data;
};

const deleteProject = async ({ id, userId }) => {
  const { data: existing, error: fetchError } = await supabase
    .from('projects')
    .select('owner_id')
    .eq('id', id)
    .maybeSingle();

  if (fetchError) throw new AppError(fetchError.message, 500);
  if (!existing) throw new AppError('Project not found.', 404);
  if (existing.owner_id !== userId) {
    throw new AppError('You do not have permission to delete this project.', 403);
  }

  const { error } = await supabase.from('projects').delete().eq('id', id);
  if (error) throw new AppError(error.message, 500);

  return true;
};

module.exports = { listProjects, getProjectById, createProject, updateProject, deleteProject };
