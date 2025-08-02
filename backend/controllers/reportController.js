// backend/controllers/reportController.js
const Test = require('../models/test');
const path = require('path');
const fs = require('fs');

// Load students from masterlist.json
const masterlistPath = path.join(__dirname, '../data/masterlist.json');
let masterlist = [];
try {
  masterlist = JSON.parse(fs.readFileSync(masterlistPath, 'utf-8'));
} catch (err) {
  console.error('Failed to load masterlist.json:', err);
}

/**
 * options: { section: 'ALL'|'A'|'B'|'C', attempted: true|false }
 */
const getReport = async (req, res, options = {}) => {
  try {
    const { date } = req.params;
    const sectionFilter = options.section && options.section !== 'ALL' ? options.section.toUpperCase() : null;
    const attemptedFlag = options.attempted !== undefined ? options.attempted : true;

    // Find test by date string
    const test = await Test.findOne({ date });
    if (!test) {
      return res.status(404).json({ message: 'Test not found for date ' + date });
    }

    // All students from masterlist.json
    const allStudents = masterlist;

    // Secids that attempted
    const attemptedSecIds = test.students.map((s) => s.secid);

    // Split attempted vs notAttempted
    const attempted = allStudents.filter((stu) => attemptedSecIds.includes(stu.secid));
    const notAttempted = allStudents.filter((stu) => !attemptedSecIds.includes(stu.secid));

    // Choose based on attemptedFlag
    let studentsList = attemptedFlag ? attempted : notAttempted;

    // Apply section filter
    if (sectionFilter) {
      studentsList = studentsList.filter((stu) => stu.section.toUpperCase() === sectionFilter);
    }

    // If attemptedFlag is true, enrich attempted students with problem details
    if (attemptedFlag) {
      studentsList = studentsList.map((stu) => {
        const testData = test.students.find((s) => s.secid === stu.secid);
        return {
          ...stu,
          problem1: testData.problem1,
          problem2: testData.problem2,
          totalScore: (testData.problem1?.score || 0) + (testData.problem2?.score || 0),
        };
      });
    }

    // Stats calculation
    const totalCount = sectionFilter
      ? allStudents.filter((stu) => stu.section.toUpperCase() === sectionFilter).length
      : allStudents.length;
    const attemptedCount = sectionFilter
      ? attempted.filter((stu) => stu.section.toUpperCase() === sectionFilter).length
      : attempted.length;
    const notAttemptedCount = totalCount - attemptedCount;

    const stats = {
      total: totalCount,
      attempted: attemptedCount,
      not_attempted: notAttemptedCount,
    };

    return res.json({
      testInfo: {
        title: test.title,
        organizer: test.organizer,
        date: test.date,
        description: test.description,
      },
      stats,
      students: studentsList,
    });
  } catch (err) {
    console.error('Error in getReport:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getReport };