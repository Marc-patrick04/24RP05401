const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../middleware/uploads');
const authController = require('../controllers/authController');
const dashboardController = require('../controllers/dashboardController');
const projectController = require('../controllers/projectController');
const userController = require('../controllers/userController');

router.get('/', (req, res) => res.render('public/home', { title: 'Home', publicPage: true }));
router.get('/directory', projectController.publicDirectory);
router.get('/directory/:code', projectController.publicProject);

router.get('/auth/login', authController.loginPage);
router.get('/auth/register', authController.registerPage);
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);
router.post('/auth/logout', auth.requireAuth, authController.logout);

router.get('/dashboard', auth.requireAuth, dashboardController.dashboard);

router.get('/projects/mine', auth.requireAuth, auth.requireRole('student'), projectController.myProjects);
router.get('/projects/new', auth.requireAuth, auth.requireRole('student'), projectController.newProjectPage);
router.post('/projects', auth.requireAuth, auth.requireRole('student'), projectController.createProject);
router.get('/projects/published', auth.requireAuth, auth.requireRole('student'), projectController.publishedProjects);
router.get('/projects/:code/edit', auth.requireAuth, auth.requireRole('student'), projectController.editPage);
router.put('/projects/:code', auth.requireAuth, auth.requireRole('student'), projectController.updateProject);
router.delete('/projects/:code', auth.requireAuth, auth.requireRole('student'), projectController.deleteProject);
router.post('/projects/:code/progress', auth.requireAuth, auth.requireRole('student'), upload.single('attachment'), projectController.addProgress);
router.post('/projects/:code/files', auth.requireAuth, auth.requireRole('student'), upload.fields([{ name: 'dissertation', maxCount: 1 }, { name: 'sourceCode', maxCount: 1 }]), projectController.uploadFinalFiles);
router.post('/projects/:code/feedback', auth.requireAuth, auth.requireRole('supervisor', 'coordinator', 'admin'), projectController.addFeedback);
router.get('/projects/:code/download/:kind', auth.requireAuth, projectController.downloadFile);
router.get('/projects/:code', auth.requireAuth, projectController.projectDetails);

router.get('/coordinator/proposals', auth.requireAuth, auth.requireRole('coordinator'), projectController.coordinatorProposals);
router.get('/coordinator/proposals/:code/similarity', auth.requireAuth, auth.requireRole('coordinator'), projectController.similarityReport);
router.post('/coordinator/proposals/:code/decision', auth.requireAuth, auth.requireRole('coordinator'), projectController.reviewDecision);
router.get('/coordinator/approved', auth.requireAuth, auth.requireRole('coordinator'), projectController.approvedProjects);
router.get('/coordinator/approved/:code/assign', auth.requireAuth, auth.requireRole('coordinator'), projectController.assignSupervisorPage);
router.post('/coordinator/approved/:code/assign', auth.requireAuth, auth.requireRole('coordinator'), projectController.assignSupervisor);

router.get('/admin/users', auth.requireAuth, auth.requireRole('admin'), userController.list);
router.get('/admin/users/new', auth.requireAuth, auth.requireRole('admin'), userController.newPage);
router.post('/admin/users', auth.requireAuth, auth.requireRole('admin'), userController.create);
router.get('/admin/users/:id/edit', auth.requireAuth, auth.requireRole('admin'), userController.editPage);
router.put('/admin/users/:id', auth.requireAuth, auth.requireRole('admin'), userController.update);

module.exports = router;
