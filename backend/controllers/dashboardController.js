// ============================================================
// controllers/dashboardController.js - Aggregate stats
// ============================================================
const Student = require('../models/Student');
const Class = require('../models/Class');
const User = require('../models/User');

// ─── @route  GET /api/dashboard/stats ────────────────────────
// @desc   Get aggregated stats for the dashboard
// @access Private
const getStats = async (req, res) => {
  try {
    // Run all queries in parallel for performance
    const [
      totalStudents,
      activeStudents,
      totalClasses,
      totalAdmins,
      genderStats,
      statusStats,
      classStats,
      recentStudents,
    ] = await Promise.all([
      // Total students
      Student.countDocuments(),

      // Active students
      Student.countDocuments({ status: 'active' }),

      // Total classes
      Class.countDocuments({ isActive: true }),

      // Total admin users
      User.countDocuments({ role: 'admin' }),

      // Gender breakdown
      Student.aggregate([
        { $group: { _id: '$gender', count: { $sum: 1 } } },
      ]),

      // Status breakdown
      Student.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),

      // Students per class (top 5)
      Student.aggregate([
        { $match: { class: { $ne: null } } },
        { $group: { _id: '$class', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 5 },
        {
          $lookup: {
            from: 'classes',
            localField: '_id',
            foreignField: '_id',
            as: 'classInfo',
          },
        },
        { $unwind: '$classInfo' },
        {
          $project: {
            className: '$classInfo.name',
            section: '$classInfo.section',
            count: 1,
          },
        },
      ]),

      // Recent 5 students added
      Student.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .populate('class', 'name section')
        .select('firstName lastName email rollNumber status createdAt class'),
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalStudents,
        activeStudents,
        inactiveStudents: totalStudents - activeStudents,
        totalClasses,
        totalAdmins,
        genderStats,
        statusStats,
        classStats,
        recentStudents,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

module.exports = { getStats };
