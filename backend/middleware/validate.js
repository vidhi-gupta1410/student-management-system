// ============================================================
// middleware/validate.js - express-validator error handler
// ============================================================
const { validationResult } = require('express-validator');

// Returns 400 with all validation errors if any exist
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }
  next();
};

module.exports = validate;
