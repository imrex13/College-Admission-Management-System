/**
 * Database Models for College Admission Management System
 * Defines MongoDB schemas using Mongoose ODM for student and course data
 */

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

/**
 * Student Department Schema
 * This schema is used dynamically for each course/department
 * Collections are created at runtime based on course names (e.g., 'ba_tamil', 'bsc_cs')
 */
const dept_schema = new mongoose.Schema({
    // Admission date - when student was admitted
    date: {
        type: Date,
        required: true
    },
    
    // Transfer date - when student was transferred (if applicable)
    trans_date: {
        type: Date   
    },
    
    // Current course name (e.g., "BA Tamil", "BSC Computer Science")
    cname: {
        type: String,
        required: true,
    },
    
    // Previous course name (used for transfers)
    pcname: {
        type: String,
        required: true,
    },
    
    // Token number - sequential number for each student in the course
    token: {
        type: Number,
        required: true,
    },
    
    // Student name
    s_name: {
        type: String,
        required: true
    },
    
    // Unique ID - auto-generated format: {Year}{CourseKey}{SerialNumber}
    // Example: "24CS001" for first CS student in 2024
    uid: {
        type: String,
        required: true,
    },
    
    // Course fees amount
    fees: {
        type: Number,
        required: true,
    },
    
    // Amount paid by student
    paid: {
        type: Number,
        default: 0  
    },
   
    // Whether student is currently in this department (active status)
    in_dept: {
        type: Boolean,
    },
    
    // Outstanding balance (negative if student owes money)
    balance: {
        type: Number,
    },
    
    // Previous fees amount (used for transfers)
    old_fees: {
        type: Number,
        default: 0
    },
    
    // Extra amount paid (positive balance)
    extra: {
        type: Number  
    },
    
    // Whether this is a transfer student
    transfered: {
        type: Boolean  
    },
    
    // Whether admission is cancelled
    cancel: {
        type: Boolean,
    }
});

/**
 * Course Schema
 * Stores information about available courses and their configurations
 */
const courseSchema = new Schema({
    // Course title (e.g., "BA Tamil", "BSC Computer Science")
    title: {
        type: String,
        required: true
    }, 
    
    // Course key used in UID generation (e.g., "TL", "CS")
    key: {
        type: String,
        required: true
    },
    
    // Course fees amount
    fees: {
        type: Number,
        required: true
    },
    
    // Maximum number of students allowed
    actualLimit: {
        type: Number,
        required: true
    },
    
    // Currently allotted/admitted students count
    allortedLimit: {
        type: Number,
        default: 0
    }
});

// Create Course model for managing course information
const setCourse = mongoose.model('Course', courseSchema);

// Export models for use in other modules
exports.setCourse = setCourse;
exports.dept_schema = dept_schema;
// const name="ba_tamil";
// const model=mongoose.model(name);





// setCourse.find()
// .then((course_list)=>{

// for (let course of course_list) {
//         const model_name = course.title.toLowerCase().replace(/\s+/g, '_');
  
//         // Check if model already exists to avoid re-compilation error
//         let model;
//         if (mongoose.models[model_name]) {
//           model = mongoose.models[model_name];
//         } else {
//           model = mongoose.model(model_name, dept_schema);
//         }
  
//         console.log(`Model created for: ${model_name}`);
//         // You can do something with 'model' here if needed
//       }
//     })
//     console.log(mongoose.modelNames());


// const ba_tamil = mongoose.model('ba_tamil',dept_schema);
// const ba_english = mongoose.model('ba_english',dept_schema);
// const bsc_maths = mongoose.model('bsc_maths',dept_schema);
// const bsc_it = mongoose.model('bsc_it',dept_schema);
// const bsc_physics = mongoose.model('bsc_physics',dept_schema);
// const b_com = mongoose.model('b_com',dept_schema);
// const b_com_ca = mongoose.model('b_com_ca',dept_schema);
// const b_com_pa = mongoose.model('b_com_pa',dept_schema);
// const b_com_bi = mongoose.model('b_com_bi',dept_schema);
// const b_com_ba = mongoose.model('b_com_ba',dept_schema);

// const b_com_it = mongoose.model('b_com_it',dept_schema);
// const bba = mongoose.model('bba',dept_schema);
// const bsc_cs = mongoose.model('bsc_cs',dept_schema);
// const bsc_ct = mongoose.model('bsc_ct',dept_schema);
// const bca = mongoose.model('bca',dept_schema);
// const bsc_iot = mongoose.model('bsc_iot',dept_schema);
// const bsc_cs_aids = mongoose.model('bsc_cs_aids',dept_schema);
// const bsc_physical_education = mongoose.model('bsc_physical_education',dept_schema);
// const ma_tamil = mongoose.model('ma_tamil',dept_schema);
// const ma_english = mongoose.model('ma_english',dept_schema);

// const msc_cs = mongoose.model('msc_cs',dept_schema);
// const m_com = mongoose.model('m_com',dept_schema);
// const msc_it = mongoose.model('msc_it',dept_schema);
// const msc_physics = mongoose.model('msc_physics',dept_schema);
// const msc_chemistry = mongoose.model('msc_chemistry',dept_schema);
// const mba = mongoose.model('mba',dept_schema);
// const pgdca = mongoose.model('pgdca',dept_schema);
// const ca_foundation = mongoose.model('ca_foundation',dept_schema);



