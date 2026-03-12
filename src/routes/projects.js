const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const { authenticate } = require('../middleware/auth');
const {
  createProjectValidator,
  updateProjectValidator,
  projectIdValidator,
  listProjectsValidator,
} = require('../validators');

// All project routes require authentication
router.use(authenticate);

/**
 * @route   GET /api/projects
 * @desc    List all projects owned by the authenticated user
 * @query   status, page, limit
 * @access  Private
 */
router.get('/', listProjectsValidator, projectController.list);

/**
 * @route   POST /api/projects
 * @desc    Create a new project
 * @access  Private
 */
router.post('/', createProjectValidator, projectController.create);

/**
 * @route   GET /api/projects/:id
 * @desc    Get a single project by ID (owner only)
 * @access  Private
 */
router.get('/:id', projectIdValidator, projectController.getOne);

/**
 * @route   PATCH /api/projects/:id
 * @desc    Update a project (owner only)
 * @access  Private
 */
router.patch('/:id', updateProjectValidator, projectController.update);

/**
 * @route   DELETE /api/projects/:id
 * @desc    Delete a project (owner only)
 * @access  Private
 */
router.delete('/:id', projectIdValidator, projectController.remove);

module.exports = router;
