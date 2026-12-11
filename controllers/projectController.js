const { Op } = require('sequelize');
const {
  Project, User, Option, SimilarityCheck, SupervisorAssignment,
  ProgressUpdate, Feedback, Department
} = require('../models');
const { compareProjects, buildHighlightedComparison, hasSharedPhrase } = require('../services/projectSimilarity');
const { createProjectCode, similarityLabel } = require('../services/projectService');

async function coordinatorCanAccess(project, user) {
  if (user.Role !== 'coordinator') return true;
  const student = await User.findByPk(project.StudentRegNumber, { attributes: ['DepartmentCode'] });
  return Boolean(student && user.DepartmentCode && student.DepartmentCode === user.DepartmentCode);
}

exports.myProjects = async (req, res, next) => {
  try {
    const projects = await Project.findAll({
      where: { StudentRegNumber: req.user.StudentRegNumber },
      order: [['createdAt', 'DESC']]
    });
    res.render('projects/my-projects', { title: 'My Projects', projects });
  } catch (error) { next(error); }
};

exports.newProjectPage = async (req, res, next) => {
  try {
    res.render('projects/new', { title: 'Submit Proposal' });
  } catch (error) { next(error); }
};

exports.createProject = async (req, res, next) => {
  try {
    const { ProjectName, ProjectProblems, ProjectSolutions, ProjectAbstract } = req.body;
    if (![ProjectName, ProjectProblems, ProjectSolutions, ProjectAbstract].every(v => v && v.trim())) {
      req.flash('error', 'Please complete all proposal fields.');
      return res.redirect('/projects/new');
    }
    const project = await Project.create({
      ProjectCode: createProjectCode(),
      ProjectName: ProjectName.trim(),
      ProjectProblems: ProjectProblems.trim(),
      ProjectSolutions: ProjectSolutions.trim(),
      ProjectAbstract: ProjectAbstract.trim(),
      OptionCode: req.user.OptionCode || null,
      StudentRegNumber: req.user.StudentRegNumber,
      ProjectStatus: 'Pending',
      IsPublished: false
    });
    req.flash('success', 'Your proposal has been submitted to the coordinator.');
    res.redirect(`/projects/${project.ProjectCode}`);
  } catch (error) { next(error); }
};

exports.projectDetails = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.code, {
      include: [{ model: User, as: 'student', attributes: ['StudentRegNumber', 'FirstName', 'LastName'] }]
    });
    if (!project) return res.status(404).render('errors/404', { title: 'Project not found' });
    const own = project.StudentRegNumber === req.user.StudentRegNumber;
    const staff = ['admin', 'coordinator'].includes(req.user.Role);
    const assigned = req.user.Role === 'supervisor' &&
      await SupervisorAssignment.findOne({ where: { ProjectCode: project.ProjectCode, SupervisorRegNumber: req.user.StudentRegNumber } });
    if (!own && !staff && !assigned && !(req.user.Role === 'student' && project.IsPublished)) {
      return res.status(403).render('errors/403', { title: 'Access denied' });
    }
    const feedback = staff || own || assigned
      ? await Feedback.findAll({ where: { ProjectCode: project.ProjectCode }, include: [{ model: User, as: 'author', attributes: ['FirstName', 'LastName', 'Role'] }], order: [['CreatedAt', 'DESC']] })
      : [];
    res.render('projects/details', { title: project.ProjectName, project, feedback });
  } catch (error) { next(error); }
};

exports.editPage = async (req, res, next) => {
  try {
    const project = await Project.findOne({ where: { ProjectCode: req.params.code, StudentRegNumber: req.user.StudentRegNumber, ProjectStatus: { [Op.in]: ['Pending', 'Changes Requested'] } } });
    if (!project) return res.status(404).render('errors/404', { title: 'Editable proposal not found' });
    res.render('projects/edit', { title: 'Edit Proposal', project });
  } catch (error) { next(error); }
};

exports.updateProject = async (req, res, next) => {
  try {
    const project = await Project.findOne({ where: { ProjectCode: req.params.code, StudentRegNumber: req.user.StudentRegNumber, ProjectStatus: { [Op.in]: ['Pending', 'Changes Requested'] } } });
    if (!project) return res.status(404).render('errors/404', { title: 'Editable proposal not found' });
    const fields = ['ProjectName', 'ProjectProblems', 'ProjectSolutions', 'ProjectAbstract'];
    for (const field of fields) {
      if (!req.body[field] || !req.body[field].trim()) {
        req.flash('error', 'All proposal fields are required.');
        return res.redirect(`/projects/${project.ProjectCode}/edit`);
      }
      project[field] = req.body[field].trim();
    }
    project.ProjectStatus = 'Pending';
    await project.save();
    req.flash('success', 'Proposal updated and returned to pending review.');
    res.redirect(`/projects/${project.ProjectCode}`);
  } catch (error) { next(error); }
};

exports.deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findOne({ where: { ProjectCode: req.params.code, StudentRegNumber: req.user.StudentRegNumber, ProjectStatus: { [Op.in]: ['Pending', 'Changes Requested'] } } });
    if (!project) return res.status(404).render('errors/404', { title: 'Proposal not found' });
    await project.destroy();
    req.flash('success', 'Proposal deleted.');
    res.redirect('/projects/mine');
  } catch (error) { next(error); }
};

exports.publishedProjects = async (req, res, next) => {
  try {
    const where = { IsPublished: true, ProjectStatus: { [Op.in]: ['Approved', 'Completed'] } };
    if (req.query.q) where.ProjectName = { [Op.like]: `%${req.query.q.trim()}%` };
    const projects = await Project.findAll({ where, order: [['ApprovedAt', 'DESC']], limit: 100 });
    res.render('projects/published', { title: 'Published Projects', projects, query: req.query.q || '' });
  } catch (error) { next(error); }
};

exports.publicDirectory = async (req, res, next) => {
  try {
    const where = { IsPublished: true, ProjectStatus: { [Op.in]: ['Approved', 'Completed'] } };
    if (req.query.q?.trim()) where.ProjectName = { [Op.like]: `%${req.query.q.trim()}%` };
    if (req.query.option) where.OptionCode = req.query.option;
    else if (req.query.department) {
      const departmentOptions = await Option.findAll({ where: { DepartmentCode: req.query.department }, attributes: ['OptionCode'], raw: true });
      where.OptionCode = { [Op.in]: departmentOptions.map(option => option.OptionCode) };
    }
    const [projects, departments, options] = await Promise.all([
      Project.findAll({ where, include: [{ model: Option, as: 'option', include: [{ model: Department, as: 'department' }] }], order: [['ApprovedAt', 'DESC']], limit: 100 }),
      Department.findAll({ order: [['DepartmentName', 'ASC']] }),
      Option.findAll({ order: [['OptionName', 'ASC']] })
    ]);
    res.render('public/directory', { title: 'Project Directory', publicPage: true, projects, departments, options, query: req.query });
  } catch (error) { next(error); }
};

exports.publicProject = async (req, res, next) => {
  try {
    const project = await Project.findOne({ where: { ProjectCode: req.params.code, IsPublished: true, ProjectStatus: { [Op.in]: ['Approved', 'Completed'] } }, include: [{ model: Option, as: 'option', include: [{ model: Department, as: 'department' }] }] });
    if (!project) return res.status(404).render('errors/404', { title: 'Project not found', publicPage: true });
    res.render('public/project', { title: project.ProjectName, publicPage: true, project });
  } catch (error) { next(error); }
};

exports.coordinatorProposals = async (req, res, next) => {
  try {
    const where = { ProjectStatus: { [Op.in]: ['Pending', 'Changes Requested'] } };
    if (req.user.Role === 'coordinator') {
      const studentIds = await User.findAll({ where: { DepartmentCode: req.user.DepartmentCode }, attributes: ['StudentRegNumber'], raw: true });
      where.StudentRegNumber = { [Op.in]: studentIds.map(user => user.StudentRegNumber) };
    }
    const projects = await Project.findAll({
      where,
      include: [{ model: User, as: 'student', attributes: ['StudentRegNumber', 'FirstName', 'LastName'] }],
      order: [['SubmittedAt', 'ASC']]
    });
    res.render('coordinator/proposals', { title: 'Project Proposals', projects });
  } catch (error) { next(error); }
};

exports.similarityReport = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.code);
    if (!project) return res.status(404).render('errors/404', { title: 'Project not found' });
    if (!(await coordinatorCanAccess(project, req.user))) return res.status(403).render('errors/403', { title: 'Access denied' });
    const existing = await Project.findAll({
      where: {
        ProjectCode: { [Op.ne]: project.ProjectCode },
        ProjectStatus: { [Op.in]: ['Approved', 'In Progress', 'Completed'] }
      },
      attributes: ['ProjectCode', 'ProjectName', 'ProjectProblems', 'ProjectSolutions', 'ProjectAbstract', 'ProjectStatus']
    });
    const results = compareProjects(project, existing).map(result => {
      const matchingProject = existing.find(item => item.ProjectCode === result.ProjectCode);
      return { ...result, comparisonFields: buildHighlightedComparison(project, matchingProject) };
    }).filter(result => hasSharedPhrase(project, existing.find(item => item.ProjectCode === result.ProjectCode)));
    await SimilarityCheck.destroy({ where: { NewProjectCode: project.ProjectCode } });
    if (results.length) {
      await SimilarityCheck.bulkCreate(results.map(r => ({
        NewProjectCode: project.ProjectCode,
        ExistingProjectCode: r.ProjectCode,
        NameSimilarity: r.NameSimilarity,
        ProblemSimilarity: r.ProblemSimilarity,
        SolutionSimilarity: r.SolutionSimilarity,
        AbstractSimilarity: r.AbstractSimilarity,
        OverallSimilarity: r.OverallSimilarity,
        CheckedBy: req.user.StudentRegNumber
      })));
    }
    res.render('coordinator/similarity', { title: 'Similarity Report', project, results, similarityLabel });
  } catch (error) { next(error); }
};

exports.reviewDecision = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.code);
    if (!project) return res.status(404).render('errors/404', { title: 'Project not found' });
    if (!(await coordinatorCanAccess(project, req.user))) return res.status(403).render('errors/403', { title: 'Access denied' });
    const { decision, comment, publish } = req.body;
    if (!['Approved', 'Rejected', 'Changes Requested'].includes(decision)) {
      req.flash('error', 'Invalid review decision.');
      return res.redirect(`/coordinator/proposals/${project.ProjectCode}`);
    }
    project.ProjectStatus = decision;
    project.CoordinatorRegNumber = req.user.StudentRegNumber;
    project.CoordinatorComment = comment || null;
    if (decision === 'Approved') project.ApprovedAt = new Date();
    if (decision !== 'Approved') project.IsPublished = false;
    else project.IsPublished = publish === 'on';
    await project.save();
    req.flash('success', `Proposal marked: ${decision}.`);
    res.redirect('/coordinator/proposals');
  } catch (error) { next(error); }
};

exports.approvedProjects = async (req, res, next) => {
  try {
    const where = { ProjectStatus: { [Op.in]: ['Approved', 'In Progress', 'Completed'] } };
    if (req.user.Role === 'coordinator') {
      const studentIds = await User.findAll({ where: { DepartmentCode: req.user.DepartmentCode }, attributes: ['StudentRegNumber'], raw: true });
      where.StudentRegNumber = { [Op.in]: studentIds.map(user => user.StudentRegNumber) };
    }
    const projects = await Project.findAll({
      where,
      include: [{ model: User, as: 'student', attributes: ['FirstName', 'LastName', 'StudentRegNumber'] }, { model: SupervisorAssignment, as: 'assignments', include: [{ model: User, as: 'supervisor', attributes: ['FirstName', 'LastName'] }] }],
      order: [['ApprovedAt', 'DESC']]
    });
    res.render('coordinator/approved', { title: 'Approved Projects', projects });
  } catch (error) { next(error); }
};

exports.assignSupervisorPage = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.code);
    if (!project) return res.status(404).render('errors/404', { title: 'Project not found' });
    if (!(await coordinatorCanAccess(project, req.user))) return res.status(403).render('errors/403', { title: 'Access denied' });
    const supervisors = await User.findAll({ where: { Role: 'supervisor', IsActive: true, ...(req.user.Role === 'coordinator' ? { DepartmentCode: req.user.DepartmentCode } : {}) }, order: [['FirstName', 'ASC']] });
    const assignment = await SupervisorAssignment.findOne({ where: { ProjectCode: project.ProjectCode } });
    res.render('coordinator/assign', { title: assignment ? 'Edit Supervisor Assignment' : 'Assign Supervisor', project, supervisors, assignment });
  } catch (error) { next(error); }
};

exports.assignSupervisor = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.code);
    if (project && !(await coordinatorCanAccess(project, req.user))) return res.status(403).render('errors/403', { title: 'Access denied' });
    const supervisor = await User.findOne({ where: { StudentRegNumber: req.body.SupervisorRegNumber, Role: 'supervisor', IsActive: true, ...(req.user.Role === 'coordinator' ? { DepartmentCode: req.user.DepartmentCode } : {}) } });
    if (!project || !supervisor) {
      req.flash('error', 'Project or supervisor not found.');
      return res.redirect('/coordinator/approved');
    }
    const assignment = await SupervisorAssignment.findOne({ where: { ProjectCode: project.ProjectCode } });
    if (assignment) { assignment.SupervisorRegNumber = supervisor.StudentRegNumber; assignment.AssignedBy = req.user.StudentRegNumber; assignment.AssignedAt = new Date(); await assignment.save(); }
    else await SupervisorAssignment.create({ ProjectCode: project.ProjectCode, SupervisorRegNumber: supervisor.StudentRegNumber, AssignedBy: req.user.StudentRegNumber });
    project.ProjectStatus = 'In Progress';
    await project.save();
    req.flash('success', assignment ? 'Supervisor assignment updated successfully.' : 'Supervisor assigned successfully.');
    res.redirect('/coordinator/approved');
  } catch (error) { next(error); }
};

exports.addProgress = async (req, res, next) => {
  try {
    const project = await Project.findOne({ where: { ProjectCode: req.params.code, StudentRegNumber: req.user.StudentRegNumber } });
    if (!project) return res.status(404).render('errors/404', { title: 'Project not found' });
    await ProgressUpdate.create({
      ProjectCode: project.ProjectCode,
      StudentRegNumber: req.user.StudentRegNumber,
      Title: req.body.Title,
      Description: req.body.Description,
      AttachmentPath: req.file ? req.file.filename : null
    });
    req.flash('success', 'Progress update submitted.');
    res.redirect(`/projects/${project.ProjectCode}`);
  } catch (error) { next(error); }
};

exports.addFeedback = async (req, res, next) => {
  try {
    const assigned = await SupervisorAssignment.findOne({ where: { ProjectCode: req.params.code, SupervisorRegNumber: req.user.StudentRegNumber } });
    if (!assigned && req.user.Role !== 'coordinator' && req.user.Role !== 'admin') return res.status(403).render('errors/403', { title: 'Access denied' });
    await Feedback.create({
      ProjectCode: req.params.code,
      AuthorRegNumber: req.user.StudentRegNumber,
      FeedbackText: req.body.FeedbackText
    });
    req.flash('success', 'Feedback submitted.');
    res.redirect(`/projects/${req.params.code}`);
  } catch (error) { next(error); }
};

exports.uploadFinalFiles = async (req, res, next) => {
  try {
    const project = await Project.findOne({ where: { ProjectCode: req.params.code, StudentRegNumber: req.user.StudentRegNumber, ProjectStatus: { [Op.in]: ['Approved', 'In Progress'] } } });
    if (!project) return res.status(404).render('errors/404', { title: 'Project not found' });
    if (req.files && req.files.dissertation && req.files.dissertation[0]) project.ProjectDissertation = req.files.dissertation[0].filename;
    if (req.files && req.files.sourceCode && req.files.sourceCode[0]) project.ProjectSourceCodes = req.files.sourceCode[0].filename;
    await project.save();
    req.flash('success', 'Project files uploaded.');
    res.redirect(`/projects/${project.ProjectCode}`);
  } catch (error) { next(error); }
};

exports.downloadFile = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.code);
    if (!project) return res.sendStatus(404);
    const allowed = project.StudentRegNumber === req.user.StudentRegNumber ||
      ['coordinator', 'admin'].includes(req.user.Role) ||
      (req.user.Role === 'supervisor' && await SupervisorAssignment.findOne({ where: { ProjectCode: project.ProjectCode, SupervisorRegNumber: req.user.StudentRegNumber } }));
    if (!allowed) return res.sendStatus(403);
    const kind = req.params.kind === 'dissertation' ? project.ProjectDissertation :
      req.params.kind === 'source-code' ? project.ProjectSourceCodes : null;
    if (!kind) return res.sendStatus(404);
    const path = require('path');
    const fs = require('fs');
    const folder = req.params.kind === 'dissertation' ? 'dissertations' : 'source-codes';
    const filePath = path.join(__dirname, '..', 'uploads', folder, kind);
    if (!fs.existsSync(filePath)) return res.sendStatus(404);
    res.download(filePath);
  } catch (error) { next(error); }
};
