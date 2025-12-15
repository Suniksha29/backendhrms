const { body, validationResult } = require('express-validator');
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};
const validateLogin = [
  body('email').isEmail().withMessage('Invalid email format'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  handleValidationErrors
];
const validateRegistration = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Invalid email format'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role').isIn(['employee', 'hr', 'admin']).withMessage('Invalid role'),
  handleValidationErrors
];
const validateEmployeeData = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Invalid email format'),
  body('department').notEmpty().withMessage('Department is required'),
  body('position').notEmpty().withMessage('Position is required'),
  body('salary').isNumeric().withMessage('Salary must be a number'),
  handleValidationErrors
];
const validateLeaveRequest = [
  body('startDate').isISO8601().withMessage('Invalid start date format'),
  body('endDate').isISO8601().withMessage('Invalid end date format'),
  body('reason').notEmpty().withMessage('Reason is required'),
  body('leaveType').isIn(['sick', 'casual', 'annual']).withMessage('Invalid leave type'),
  handleValidationErrors
];
module.exports = {
  validateLogin,
  validateRegistration,
  validateEmployeeData,
  validateLeaveRequest,
  handleValidationErrors
};
