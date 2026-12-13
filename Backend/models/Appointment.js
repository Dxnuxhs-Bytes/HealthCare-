const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
    {
        patientName: {
            type: String,
            required: true,
            trim: true
        },

        age: {
            type: Number,
            required: true,
            min: 1,
            max: 120
        },

        gender: {
            type: String,
            required: true,
            enum: ["Male", "Female", "Other"]
        },

        phone: {
            type: String,
            required: true,
            trim: true,
            match: /^[0-9]{10}$/
        },

        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true
        },

        doctor: {
            type: String,
            required: true,
            trim: true
        },

        specialization: {
            type: String,
            trim: true,
            default: ""
        },

        appointmentDate: {
            type: Date,
            required: true
        },

        appointmentTime: {
            type: String,
            required: true,
            trim: true
        },

        symptoms: {
            type: String,
            required: true,
            trim: true
        },

        status: {
            type: String,
            enum: [
                "Pending",
                "Confirmed",
                "Cancelled",
                "Completed"
            ],
            default: "Pending"
        }
    },
    {
        timestamps: true
    }
);

appointmentSchema.index(
    {
        doctor: 1,
        appointmentDate: 1,
        appointmentTime: 1
    },
    {
        unique: true,
        partialFilterExpression: {
            status: {
                $in: ["Pending", "Confirmed", "Completed"]
            }
        }
    }
);

module.exports = mongoose.model(
    "Appointment",appointmentSchema
);

