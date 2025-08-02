// backend/routes/reportRoutes.js
const express = require('express');
const router = express.Router();
const { getReport } = require('../controllers/reportController');

// Route 1: CSE-wide attempted report
router.get('/:date', (req, res) => getReport(req, res, { section: 'ALL', attempted: true }));

// Route 2: CSE-wide not attempted report
router.get('/:date/not_attempted', (req, res) => getReport(req, res, { section: 'ALL', attempted: false }));

// Route 3: Section A attempted report
router.get('/:date/section_a', (req, res) => getReport(req, res, { section: 'A', attempted: true }));

// Route 4: Section A not attempted report
router.get('/:date/section_a/not_attempted', (req, res) => getReport(req, res, { section: 'A', attempted: false }));

// Route 5: Section B attempted report
router.get('/:date/section_b', (req, res) => getReport(req, res, { section: 'B', attempted: true }));

// Route 6: Section B not attempted report
router.get('/:date/section_b/not_attempted', (req, res) => getReport(req, res, { section: 'B', attempted: false }));

// Route 7: Section C attempted report
router.get('/:date/section_c', (req, res) => getReport(req, res, { section: 'C', attempted: true }));

// Route 8: Section C not attempted report
router.get('/:date/section_c/not_attempted', (req, res) => getReport(req, res, { section: 'C', attempted: false }));

module.exports = router;
