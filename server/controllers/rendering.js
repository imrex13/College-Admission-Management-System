/**
 * Rendering Controller
 * Handles all page rendering operations for the College Admission Management System
 * This controller is responsible for serving EJS templates with appropriate data
 */

const express = require('express');
const bp = require('body-parser');
const app = express();
const db = require('../database/database');

// Import database models
require('../models/models');
const { dept_schema } = require('../models/models');
const { setCourse } = require('../models/models');
const login_data = require('../models/login');
const mongoose = require('mongoose');

/**
 * Render Login Page
 * Serves the initial login page without layout
 * This is the landing page of the application
 */
exports.login = async (req, res) => {
    res.render('login', { 
        layout: false,  // No layout wrapper for login page
        ch: ''          // Empty error message initially
    });
}

/**
 * Render Home Dashboard
 * Main dashboard page shown after successful login
 * Displays college information and navigation options
 */
exports.home = async (req, res) => {
    res.render('home');
}

/**
 * Render User Registration Form
 * Admin-only page for creating new user accounts
 * Rendered without layout for focused form experience
 */
exports.sign_form = async (req, res) => {
    res.render('singup', { layout: false });
}

/**
 * Render New Admission Form
 * Displays form for registering new students
 * Fetches all available courses from database for dropdown selection
 */
exports.new = async (req, res) => {
    try {
        // Fetch all available courses for the dropdown
        const fitchdata = await setCourse.find({});
        console.log('Available courses loaded:', fitchdata.length);
        
        res.render('new-admission', { 
            uid: "nodata",      // Initial state - no UID generated yet
            fitchdata           // Course data for dropdown
        });
    } catch (error) {
        console.error('Error loading new admission page:', error);
        res.status(500).send('Error loading admission form');
    }
}

/**
 * Render Transfer Admission Form
 * Allows students to transfer between courses/departments
 * Loads course options for transfer destination selection
 */
exports.transfer = async (req, res) => {
    try {
        // Fetch all courses for transfer options
        const fitchdata = await setCourse.find({});
        
        res.render('transfer-admission', {
            data: null,         // No student data initially
            options: fitchdata  // Available courses for transfer
        });
    } catch (error) {
        console.error('Error loading transfer page:', error);
        res.status(500).send('Error loading transfer form');
    }
}

/**
 * Render Admission Cancellation Form
 * Handles student admission cancellation requests
 * Simple form that searches for student by UID
 */
exports.cancel = async (req, res) => {
    res.render('cancel');
}
 

 // Opening Reports Page
exports.report = async (req, res) => {
    const fitchdata= await setCourse.find({});
    res.render('reports',{options:fitchdata});
}
 

// Opening Powered_By Page
exports.Powered_by = async (req, res) => {
    res.render('Powered_by');
}
