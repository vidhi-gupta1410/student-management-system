// ============================================================
// controllers/classController.js - Class CRUD operations
// ============================================================
const Class = require('../models/Class');
const Student = require('../models/Student');

// ─── @route  GET /api/classes ────────────────────────────────
const getClasses = async (req, res) => {
  try {
    const classes = await Class.find({ isActive: true })
      .populate('studentCount')  // virtual field count
      .sort({ name: 1 });

    res.status(200).json({ success: true, count: classes.length, classes });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// ─── @route  GET /api/classes/:id ────────────────────────────
const getClass = async (req, res) => {
  try {
    const cls = await Class.findById(req.params.id).populate('studentCount');
    if (!cls) {
      return res.status(404).json({ success: false, message: 'Class not found.' });
    }

    // Get all students in this class
    const students = await Student.find({ class: req.params.id }).select(
      'firstName lastName rollNumber email status'
    );

    res.status(200).json({ success: true, class: cls, students });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// ─── @route  POST /api/classes ───────────────────────────────
const createClass = async (req, res) => {
  try {
    const existing = await Class.findOne({ name: req.body.name });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'A class with this name already exists.',
      });
    }

    const cls = await Class.create({ ...req.body, createdBy: req.user._id });

    res.status(201).json({
      success: true,
      message: 'Class created successfully!',
      class: cls,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

// ─── @route  PUT /api/classes/:id ────────────────────────────
const updateClass = async (req, res) => {
  try {
    const cls = await Class.findById(req.params.id);
    if (!cls) {
      return res.status(404).json({ success: false, message: 'Class not found.' });
    }

    const updated = await Class.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Class updated successfully!',
      class: updated,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// ─── @route  DELETE /api/classes/:id ─────────────────────────
const deleteClass = async (req, res) => {
  try {
    const cls = await Class.findById(req.params.id);
    if (!cls) {
      return res.status(404).json({ success: false, message: 'Class not found.' });
    }

    // Unassign students from this class before deleting
    await Student.updateMany({ class: req.params.id }, { $set: { class: null } });
    await Class.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Class deleted. Students have been unassigned.',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

module.exports = { getClasses, getClass, createClass, updateClass, deleteClass };
