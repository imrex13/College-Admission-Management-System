/**
 * User Authentication Model
 * Handles user login credentials for the College Admission Management System
 */

const mongoose = require('mongoose');

/**
 * Login Schema
 * Stores user authentication information
 * Supports both admin and regular user accounts
 */
const login_sch = mongoose.Schema({
    // Username for login (e.g., "admin", "user1")
    name: {
        type: String,
        required: true,
        unique: true // Ensure unique usernames
    },
    
    // User password (stored as plain text - should be hashed in production)
    pass: {
        type: String,
        required: true
    },
    
    // Confirm password field (used during registration)
    cpass: {
        type: String,
        required: true
    }
});

// Create Login model
const LoginModel = mongoose.model('login', login_sch);

// Export model for use in authentication controllers
module.exports = LoginModel;