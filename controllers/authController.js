const bcrypt = require('bcrypt');
const { User } = require('../models');

exports.loginPage = (req, res) => res.render('auth/login', { title: 'Login' });

exports.registerPage = async (req, res, next) => {
  try {
    const { Option, Department } = require('../models');
    const [options, departments] = await Promise.all([Option.findAll({ order: [['OptionName', 'ASC']] }), Department.findAll({ order: [['DepartmentName', 'ASC']] })]);
    res.render('auth/register', { title: 'Student registration', options, departments });
  } catch (error) { next(error); }
};

exports.register = async (req, res, next) => {
  try {
    const { StudentRegNumber, FirstName, LastName, Email, PhoneNumber, Gender, DepartmentCode, OptionCode, Password, ConfirmPassword } = req.body;
    if (![StudentRegNumber, FirstName, LastName, Email, DepartmentCode, OptionCode, Password].every(v => v && v.trim())) {
      req.flash('error', 'Complete all required fields.');
      return res.redirect('/auth/register');
    }
    if (Password.length < 8 || Password !== ConfirmPassword) {
      req.flash('error', 'Passwords must match and contain at least 8 characters.');
      return res.redirect('/auth/register');
    }
    const existing = await User.findOne({ where: { [require('sequelize').Op.or]: [{ StudentRegNumber: StudentRegNumber.trim() }, { Email: Email.trim() }] } });
    if (existing) {
      req.flash('error', 'That registration number or email is already registered.');
      return res.redirect('/auth/register');
    }
    const { Option } = require('../models');
    const option = await Option.findOne({ where: { OptionCode, DepartmentCode } });
    if (!option) { req.flash('error', 'Choose a program that belongs to the selected department.'); return res.redirect('/auth/register'); }
    await User.create({
      StudentRegNumber: StudentRegNumber.trim(),
      FirstName: FirstName.trim(),
      LastName: LastName.trim(),
      Email: Email.trim(),
      PhoneNumber: PhoneNumber || null,
      Gender: Gender || null,
      DepartmentCode, OptionCode,
      Role: 'student',
      PasswordHash: await bcrypt.hash(Password, 12)
    });
    req.flash('success', 'Account created. You can now sign in.');
    res.redirect('/auth/login');
  } catch (error) { next(error); }
};

exports.login = async (req, res, next) => {
  try {
    const { login, registrationNumber, password } = req.body;
    const identifier = (login || registrationNumber || '').trim();
    const user = await User.findOne({ where: { [require('sequelize').Op.or]: [{ StudentRegNumber: identifier }, { Email: identifier }] } });
    if (!user || !user.IsActive || !(await bcrypt.compare(password || '', user.PasswordHash))) {
      req.flash('error', 'Invalid email/registration number or password.');
      return res.redirect('/auth/login');
    }
    req.session.userId = user.StudentRegNumber;
    req.flash('success', `Welcome, ${user.FirstName}.`);
    res.redirect('/dashboard');
  } catch (error) { next(error); }
};

exports.logout = (req, res) => {
  req.session.destroy(() => res.redirect('/auth/login'));
};
