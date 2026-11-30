const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({

    rollNo: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    name: {
        type: String,
        required: true,
        minlength: 3,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    phone: {
        type: String,
        required: true
    },

    department: {
        type: String,
        required: true,
        enum: ["CSE", "CSE-AIML", "IT", "ECE", "EEE", "MECH", "CIVIL"]
    },

    year: {
        type: Number,
        required: true,
        min: 1,
        max: 4
    },

    section: {
        type: String,
        required: true,
        enum: ["A", "B", "C"]
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Student", studentSchema);