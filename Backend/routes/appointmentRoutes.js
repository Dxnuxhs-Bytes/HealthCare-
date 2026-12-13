const express = require("express");
const Appointment = require("../models/Appointment");

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const {
            patientName,
            age,
            gender,
            phone,
            email,
            doctor,
            appointmentDate,
            appointmentTime,
            symptoms
        } = req.body || {};

        const requiredFields = [
            patientName,
            age,
            gender,
            phone,
            email,
            doctor,
            appointmentDate,
            appointmentTime,
            symptoms
        ];

        if (requiredFields.some(value =>
            value === undefined || value === null ||
            String(value).trim() === ""
        )) {
            return res.status(400).json({
                message: "Please provide all required appointment details."
            });
        }

        const textFields = [
            patientName, gender, phone, email, doctor,
            appointmentDate, appointmentTime, symptoms
        ];

        if (textFields.some(value => typeof value !== "string")) {
            return res.status(400).json({
                message: "Invalid appointment data."
            });
        }

        const cleanName = patientName.trim();
        const cleanGender = gender.trim();
        const cleanPhone = phone.trim();
        const cleanEmail = email.trim().toLowerCase();
        const cleanDoctor = doctor.trim();
        const cleanDate = appointmentDate.trim();
        const cleanTime = appointmentTime.trim();
        const cleanSymptoms = symptoms.trim();

        if (
            cleanName.length > 100 ||
            cleanDoctor.length > 100 ||
            cleanSymptoms.length > 1000 ||
            cleanEmail.length > 254 ||
            cleanTime.length > 40
        ) {
            return res.status(400).json({
                message: "One or more appointment fields exceed the allowed length."
            });
        }

        const patientAge = Number(age);

        if (
            !Number.isInteger(patientAge) ||
            patientAge < 1 ||
            patientAge > 120
        ) {
            return res.status(400).json({
                message: "Age must be between 1 and 120."
            });
        }

        if (!["Male", "Female", "Other"].includes(cleanGender)) {
            return res.status(400).json({
                message: "Please select a valid gender."
            });
        }

        if (!/^[0-9]{10}$/.test(cleanPhone)) {
            return res.status(400).json({
                message: "Phone number must contain exactly 10 digits."
            });
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(cleanEmail)) {
            return res.status(400).json({
                message: "Please provide a valid email address."
            });
        }

        if (!/^\d{4}-\d{2}-\d{2}$/.test(cleanDate)) {
            return res.status(400).json({
                message: "Please provide a valid appointment date."
            });
        }

        const selectedDate = new Date(`${cleanDate}T00:00:00`);

        if (
            Number.isNaN(selectedDate.getTime()) ||
            selectedDate.getFullYear() !== Number(cleanDate.slice(0, 4)) ||
            selectedDate.getMonth() + 1 !== Number(cleanDate.slice(5, 7)) ||
            selectedDate.getDate() !== Number(cleanDate.slice(8, 10))
        ) {
            return res.status(400).json({
                message: "Please provide a valid appointment date."
            });
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate <= today) {
            return res.status(400).json({
                message: "Appointment date must be a future date."
            });
        }

        if (!cleanTime || !cleanDoctor) {
            return res.status(400).json({
                message: "Please select a doctor and appointment time."
            });
        }

        const existingAppointment = await Appointment.findOne({
            doctor: cleanDoctor,
            appointmentDate: selectedDate,
            appointmentTime: cleanTime,
            status: { $ne: "Cancelled" }
        });

        if (existingAppointment) {
            return res.status(409).json({
                field: "appointment",
                message: "This doctor is already booked for the selected date and time."
            });
        }

        const appointment = new Appointment({
            patientName: cleanName,
            age: patientAge,
            gender: cleanGender,
            phone: cleanPhone,
            email: cleanEmail,
            doctor: cleanDoctor,
            appointmentDate: selectedDate,
            appointmentTime: cleanTime,
            symptoms: cleanSymptoms
        });

        const savedAppointment = await appointment.save();

        return res.status(201).json({
            message: "Appointment booked successfully.",
            appointment: {
                doctor: savedAppointment.doctor,
                appointmentDate: savedAppointment.appointmentDate,
                appointmentTime: savedAppointment.appointmentTime,
                status: savedAppointment.status
            }
        });

    } catch (error) {
        console.error("Appointment booking failed:", error.name || "BookingError", error.code || "NO_ERROR_CODE");

        if (error.code === 11000) {
            return res.status(409).json({
                field: "appointment",
                message: "This doctor is already booked for the selected date and time."
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: "Invalid appointment data."
            });
        }

        return res.status(500).json({
            message: "Unable to book the appointment at this time."
        });
    }
});

// Patient-record listing is disabled in the public demo.
router.get("/", (req, res) => {
    return res.status(404).json({
        message: "This feature is not available in the public demo."
    });
});

// Individual patient-record retrieval is disabled in the public demo.
router.get("/:id", (req, res) => {
    return res.status(404).json({
        message: "This feature is not available in the public demo."
    });
});

// Appointment updates are disabled in the public demo.
router.patch("/:id", (req, res) => {
    return res.status(404).json({
        message: "This feature is not available in the public demo."
    });
});

// Appointment deletion is disabled in the public demo.
router.delete("/:id", (req, res) => {
    return res.status(404).json({
        message: "This feature is not available in the public demo."
    });
});

module.exports = router;