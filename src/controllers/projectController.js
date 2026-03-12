const projectService = require('../services/projectService');

const list = async (req, res, next) => {
  try {
    const { status, page, limit } = req.query;
    const result = await projectService.listProjects({
      userId: req.user.id,
      companyId: req.user.company_id,
      status,
      page: Number(page),
      limit: Number(limit),
    });

    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
};

const getOne = async (req, res, next) => {
  try {
    const project = await projectService.getProjectById({
      id: req.params.id,
      userId: req.user.id,
    });

    res.json({ success: true, data: { project } });
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const { title, description, status, company_id } = req.body;
    const project = await projectService.createProject({
      userId: req.user.id,
      companyId: company_id || req.user.company_id,
      title,
      description,
      status,
    });

    res.status(201).json({
      success: true,
      message: 'Project created successfully.',
      data: { project },
    });
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const project = await projectService.updateProject({
      id: req.params.id,
      userId: req.user.id,
      updates: req.body,
    });

    res.json({
      success: true,
      message: 'Project updated successfully.',
      data: { project },
    });
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    await projectService.deleteProject({ id: req.params.id, userId: req.user.id });
    res.json({ success: true, message: 'Project deleted successfully.' });
  } catch (err) {
    next(err);
  }
};

module.exports = { list, getOne, create, update, remove };
