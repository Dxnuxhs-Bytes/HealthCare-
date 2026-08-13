const form = document.getElementById("appointmentForm");

const patientName = document.getElementById("patientName");
const age = document.getElementById("age");
const gender = document.getElementById("gender");
const phone = document.getElementById("phone");
const email = document.getElementById("email");
const doctor = document.getElementById("Doctor");
const appointmentDate = document.getElementById("appointmentDate");
const timeSlot = document.getElementById("timeSlot");
const symptoms = document.getElementById("symptoms");

const summaryCard = document.getElementById("summaryCard");
const notification = document.getElementById("notification");

const selectedDoctor = localStorage.getItem("selectedDoctor");

if (selectedDoctor && doctor) {
    doctor.value = selectedDoctor;
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    clearErrors();
    validateForm();
});

function clearErrors() {
    const errors = document.querySelectorAll(".error");

    errors.forEach(function (error) {
        error.textContent = "";
    });
}

function validateForm() {
    if (patientName.value.trim() === "") {
        document.getElementById("nameError").textContent =
            "Patient Name is Required.";
        patientName.focus();
        return;
    }

    const patientAge = Number(age.value);

    if (
        age.value.trim() === "" ||
        !Number.isInteger(patientAge) ||
        patientAge < 1 ||
        patientAge > 120
    ) {
        document.getElementById("ageError").textContent =
            "Age Should Be Between 1 and 120.";
        age.focus();
        return;
    }

    if (gender.value === "") {
        document.getElementById("genderError").textContent =
            "Please Select Your Gender.";
        gender.focus();
        return;
    }

    if (!/^[0-9]{10}$/.test(phone.value.trim())) {
        document.getElementById("phoneError").textContent =
            "Phone Number Must Contain 10 Digits.";
        phone.focus();
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        document.getElementById("emailError").textContent =
            "Please Enter a Valid Email.";
        email.focus();
        return;
    }

    if (doctor.value.trim() === "") {
        document.getElementById("doctorError").textContent =
            "Please Select a Doctor.";
        doctor.focus();
        return;
    }

    validateDate();
}

function validateDate() {
    if (appointmentDate.value === "") {
        document.getElementById("dateError").textContent =
            "Please Select a Future Date.";
        appointmentDate.focus();
        return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(
        appointmentDate.value + "T00:00:00"
    );

    if (selectedDate <= today) {
        document.getElementById("dateError").textContent =
            "Please Select a Future Date.";
        appointmentDate.focus();
        return;
    }

    if (timeSlot.value === "") {
        document.getElementById("timeError").textContent =
            "Select a Suitable Time Slot.";
        timeSlot.focus();
        return;
    }

    if (symptoms.value.trim() === "") {
        document.getElementById("symptomError").textContent =
            "Please Share Your Symptoms.";
        symptoms.focus();
        return;
    }

    bookAppointment();
}

async function bookAppointment() {
    const booking = {
        patientName: patientName.value.trim(),
        age: Number(age.value),
        gender: gender.value,
        phone: phone.value.trim(),
        email: email.value.trim(),
        doctor: doctor.value.trim(),
        appointmentDate: appointmentDate.value,
        appointmentTime: timeSlot.value,
        symptoms: symptoms.value.trim()
    };

    try {
        const response = await fetch(
            "http://localhost:3000/api/appointments",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(booking)
            }
        );

        const result = await response.json();

        if (!response.ok) {
            if (result.field === "appointment") {
                document.getElementById("timeError").textContent =
                    result.message;
            } else {
                alert(
                    result.message ||
                    "Unable to book appointment."
                );
            }

            return;
        }

        displaySummary(result.appointment);
        showNotification();

        form.reset();

        if (selectedDoctor && doctor) {
            doctor.value = selectedDoctor;
        }

    } catch (error) {
        console.error("Backend connection error:", error);

        alert(
            "Unable to connect to the appointment server. " +
            "Please make sure the backend server is running."
        );
    }
}

function displaySummary(booking) {
    summaryCard.innerHTML = `
        <h3>Appointment Confirmed</h3>

        <br>

        <p>
            <strong>Patient:</strong>
            ${booking.patientName}
        </p>

        <p>
            <strong>Age:</strong>
            ${booking.age}
        </p>

        <p>
            <strong>Gender:</strong>
            ${booking.gender}
        </p>

        <p>
            <strong>Doctor:</strong>
            ${booking.doctor}
        </p>

        <p>
            <strong>Date:</strong>
            ${formatDate(booking.appointmentDate)}
        </p>

        <p>
            <strong>Time:</strong>
            ${booking.appointmentTime}
        </p>

        <p>
            <strong>Phone:</strong>
            ${booking.phone}
        </p>

        <p>
            <strong>Email:</strong>
            ${booking.email}
        </p>

        <p>
            <strong>Symptoms:</strong>
            ${booking.symptoms}
        </p>

        <p>
            <strong>Status:</strong>
            <span class="appointment-status">
                ${booking.status || "Pending"}
            </span>
        </p>
    `;
}

function formatDate(date) {
    if (!date) {
        return "";
    }

    return new Date(date).toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        }
    );
}

function showNotification() {
    notification.classList.add("show");

    setTimeout(function () {
        notification.classList.remove("show");
    }, 3000);
}
