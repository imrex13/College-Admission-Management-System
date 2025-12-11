// College Admission Management System - Main Application File
// This file sets up the Express.js server and configures all middleware

// Import required modules
const express = require('express');
const app = express();
const bp = require('body-parser');
const express_layouts = require('express-ejs-layouts');
const routes = require('./server/routers/router');

// Initialize database models and connection
require('./server/models/models');
const mongoose = require('mongoose');
const connect = require("./server/database/database");

// Server configuration
const port = 300;

// Configure EJS templating engine with layouts
app.use(express_layouts);
app.set('layout', './layouts/main'); // Set default layout template
app.set('view engine', 'ejs'); // Set EJS as the templating engine

// Configure middleware for parsing request bodies
app.use(bp.json()); // Parse JSON payloads
app.use(bp.urlencoded({ extended: false })); // Parse URL-encoded payloads

// Serve static files (CSS, images, JavaScript) from public directory
app.use(express.static('public'));

// Configure application routes
app.use(routes);

// Start the server and listen on specified port
app.listen(port, () => {
    console.log(`🚀 College Admission Management System running at http://localhost:${port}`);
    console.log(`📊 Database: MongoDB connected to 'gasc' database`);
    console.log(`🎓 Ready to manage college admissions!`);
});