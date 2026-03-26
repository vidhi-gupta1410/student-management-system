// ============================================================
// routes/studentRoutes.js
// ============================================================
const express = require('express');
const router = express.Router();
const { body } = require('express-validator');

const {
  getStudents, getStudent, createStudent, updateStudent, deleteStudent,
} = require('../controllers/studentController');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');

// Validation rules for creating/updating students
const studentRules = [
  body('firstName').trim().notEmpty().withMessage('First name is required'),
  body('lastName').trim().notEmpty().withMessage('Last name is required'),
  body('email').isEmail().withMessage('Enter a valid email').normalizeEmail(),
  body('rollNumber').trim().notEmpty().withMessage('Roll number is required'),
  body('gender').isIn(['male', 'female', 'other']).withMessage('Gender must be male, female, or other'),
];

// All routes below require authentication
router.use(protect);

router.route('/')
  .get(getStudents)                                           // Any logged-in user can view
  .post(authorize('admin'), studentRules, validate, createStudent); // Only admins can add

router.route('/:id')
  .get(getStudent)
  .put(authorize('admin'), updateStudent)
  .delete(authorize('admin'), deleteStudent);

module.exports = router;
