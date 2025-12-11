/**
 * Database Configuration File
 * Establishes connection to MongoDB database for the College Admission Management System
 */

const mongoose = require('mongoose');

/**
 * MongoDB Connection Configuration
 * Connects to local MongoDB instance on default port 27017
 * Database name: 'gasc' (Gobi Arts & Science College)
 */
mongoose.connect("mongodb://127.0.0.1:27017/gasc")
    .then(() => {
        console.log("✅ MongoDB Connected Successfully");
        console.log("📁 Database: gasc");
        console.log("🔗 Connection: mongodb://127.0.0.1:27017/gasc");
    })
    .catch((err) => {
        console.error("❌ MongoDB Connection Error:", err);
        console.error("🔧 Please ensure MongoDB is running on localhost:27017");
    });

// Export mongoose instance for use in other modules
module.exports = mongoose;