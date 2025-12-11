/**
 * Main Router Configuration
 * Defines all routes for the College Admission Management System
 * Handles both GET (page rendering) and POST (data processing) requests
 */

const express = require('express');
const router = express.Router();

// Import controllers
const controller = require('../controllers/controller');
const rendering = require('../controllers/rendering');

// ==================== PAGE RENDERING ROUTES ====================
// These routes render EJS templates for user interface

// Authentication & Home Routes
router.get('/', rendering.login);                    // Login page (landing page)
router.get('/home', rendering.home);                 // Main dashboard after login
router.get('/sign_up', rendering.sign_form);         // User registration form

// Admission Management Pages
router.get('/new-admission', rendering.new);         // New student admission form
router.get('/transfer-admission', rendering.transfer); // Course transfer form
router.get('/cancel', rendering.cancel);             // Admission cancellation form

// Reporting Pages
router.get('/report', rendering.report);             // Main reports page
router.get('/Powered_by', rendering.Powered_by);     // Developer credits page

// ==================== AUTHENTICATION ROUTES ====================
// Handle user login and registration

router.post('/login', controller.login_fill);        // Process login form
router.post('/signup_data', controller.signdata);    // Process registration form

// ==================== ADMISSION MANAGEMENT ROUTES ====================
// Handle student admission operations

// New Admission Routes
router.get('/new_student/:id/:s_name/:token/:fees/:cname', controller.new2); // Redirect after admission
router.post('/form_submit', controller.dept);        // Process new admission form

// Transfer Admission Routes
router.post('/get_uid_details', controller.get_uid); // Get student details for transfer
router.post('/transfer-submit', controller.transfer_admission); // Process transfer

// Cancellation Routes
router.post('/cancel_uid_details', controller.cancel_uid); // Get student details for cancellation
router.get('/cancel_update/:dept/:uid', controller.update_uid); // Process cancellation

// ==================== COURSE MANAGEMENT ROUTES ====================
// Handle course and administrative operations

router.post('/add_course', controller.courseAdd);    // Add new course
router.post('/update_limit', controller.update_limit); // Update course limits
router.post('/updateAdmin', controller.updateAdmin); // Update course information

// ==================== REPORTING & ANALYTICS ROUTES ====================
// Generate various reports and statistics

// General Reports
router.get('/admission_reports', controller.admission_report);     // Main admission reports
router.get('/cancel_reports', controller.cancel_reports);          // Cancellation reports
router.get('/TotalReport', controller.fullcoo);                    // Complete system report

// Date-based Reports
router.get('/cancel_reports_date', controller.cancel_reports_date); // Date-wise cancellation reports
router.post('/date_cancel_reports', controller.date_cancel_reports); // Process date filter for cancellations
router.post('/date_admission_reports', controller.date_admission_reports); // Date-wise admission reports
router.post('/report_date', controller.report_date);               // Process date-based reports

// Department-based Reports
router.get('/cancel_reports_dept', controller.cancel_reports_dept); // Department-wise cancellation reports
router.post('/dept_cancel_reports', controller.dept_cancel_reports); // Process dept filter for cancellations
router.post('/dept_admission_reports', controller.dept_admission_report); // Department-wise admission reports
router.post('/report_dept', controller.searchAndDateFind);          // Process department-based reports

// ==================== UTILITY ROUTES ====================
// Helper endpoints for data retrieval

router.get('/get-collection-count', controller.getCollectionCount); // Get admission statistics

// Export router for use in main application
module.exports = router;





