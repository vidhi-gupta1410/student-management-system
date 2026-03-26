// ============================================================
// controllers/studentController.js - Student CRUD operations
// ============================================================
const Student = require('../models/Student');

// ─── @route  GET /api/students ───────────────────────────────
// @desc   Get all students with search, filter, pagination
// @access Private
const getStudents = async (req, res) => {
  try {
    const {
      search = '',
      status,
      classId,
      gender,
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      order = 'desc',
    } = req.query;

    // Build query object
    const query = {};

    // Text search across multiple fields
    if (search) {
      query.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { rollNumber: { $regex: search, $options: 'i' } },
      ];
    }

    if (status) query.status = status;
    if (classId) query.class = classId;
    if (gender) query.gender = gender;

    // Pagination
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Sort direction
    const sortOrder = order === 'asc' ? 1 : -1;

    const [students, total] = await Promise.all([
      Student.find(query)
        .populate('class', 'name section')  // Join with Class model
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(limitNum),
      Student.countDocuments(query),
    ]);

    res.status(200).json({
      success: true,
      count: students.length,
      total,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      students,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

// ─── @route  GET /api/students/:id ───────────────────────────
// @desc   Get a single student by ID
// @access Private
const getStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate('class', 'name section teacherName');

    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found.' });
    }

    res.status(200).json({ success: true, student });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// ─── @route  POST /api/students ──────────────────────────────
// @desc   Create a new student
// @access Private (Admin)
const createStudent = async (req, res) => {
  try {
    const studentData = { ...req.body, createdBy: req.user._id };

    // Check for duplicate roll number
    const existing = await Student.findOne({ rollNumber: req.body.rollNumber });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'A student with this roll number already exists.',
      });
    }

    const student = await Student.create(studentData);
    const populated = await student.populate('class', 'name section');

    res.status(201).json({
      success: true,
      message: 'Student created successfully!',
      student: populated,
    });
  } catch (error) {
    // Handle MongoDB duplicate key error
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      return res.status(400).json({
        success: false,
        message: `${field === 'email' ? 'Email' : 'Roll number'} already exists.`,
      });
    }
    res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

// ─── @route  PUT /api/students/:id ───────────────────────────
// @desc   Update a student
// @access Private (Admin)
const updateStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found.' });
    }

    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    ).populate('class', 'name section');

    res.status(200).json({
      success: true,
      message: 'Student updated successfully!',
      student: updated,
    });
  } catch (error) {
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      return res.status(400).json({
        success: false,
        message: `${field} already exists.`,
      });
    }
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// ─── @route  DELETE /api/students/:id ────────────────────────
// @desc   Delete a student
// @access Private (Admin)
const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found.' });
    }

    await Student.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Student deleted successfully!',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

module.exports = { getStudents, getStudent, createStudent, updateStudent, deleteStudent };
