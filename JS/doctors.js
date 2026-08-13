const doctors = [
    {
        id: 1,
        name: "Dr. Zara",
        specialization: "Cardiologist",
        experience: "10 Years",
        hospital: "Apollo Hospital",
        fee: 700,
        rating: "★★★★★",
        image: "./images/doctor1.png"
    },
    {
        id: 2,
        name: "Dr. John Smith",
        specialization: "Dentist",
        experience: "8 Years",
        hospital: "Fortis Hospital",
        fee: 500,
        rating: "★★★★☆",
        image: "./images/doctor.png"
    },
    {
        id: 3,
        name: "Dr. Emily Brown",
        specialization: "Neurologist",
        experience: "12 Years",
        hospital: "MIOT Hospital",
        fee: 900,
        rating: "★★★★★",
        image: "./images/doctor2.png"
    },
    {
        id: 4,
        name: "Dr. Michael Brown",
        specialization: "Orthopedic",
        experience: "15 Years",
        hospital: "Global Hospital",
        fee: 800,
        rating: "★★★★★",
        image: "./images/doctor3.png"
    },
    {
        id: 5,
        name: "Dr. Priya Sharma",
        specialization: "Pediatrician",
        experience: "9 Years",
        hospital: "Rainbow Hospital",
        fee: 600,
        rating: "★★★★☆",
        image: "./images/doctor4.png"
    },
    {
        id: 6,
        name: "Dr. Michael Lee",
        specialization: "Cardiologist",
        experience: "14 Years",
        hospital: "Apollo Hospital",
        fee: 950,
        rating: "★★★★★",
        image: "./images/doctor5.png"
    }
];
const doctorContainer = document.getElementById("doctorContainer");
const searchDoctor = document.getElementById("searchDoctor");
const specializationFilter = document.getElementById("specializationFilter");
function displayDoctors(doctorList){
    doctorContainer.innerHTML = "";
    doctorList.forEach((doctor)=>{
        doctorContainer.innerHTML += `
        <div class="doctor-card">
             <img src="${doctor.image}" alt="${doctor.name}">
            <div class="doctor-info">
                <h3>${doctor.name}</h3>
                <p><strong>Specialization:</strong>
                ${doctor.specialization}</p>
                <p><strong>Experience:</strong>
                ${doctor.experience}</p>
                <p><strong>Hospital:</strong>
                ${doctor.hospital}</p>
                <p><strong>Consultation Fee:</strong>
                ₹${doctor.fee}</p>
                <p><strong>Rating:</strong>
                ${doctor.rating}</p>
                <button
                    class="btn"
                    onclick="bookAppointment('${doctor.name}')">
                    Book Appointment
                </button>
            </div>
        </div>
        `;
    });
}
displayDoctors(doctors);
searchDoctor.addEventListener("input", ()=>{
    const searchValue = searchDoctor.value.toLowerCase();
    const filteredDoctors = doctors.filter((doctor)=>{
        return doctor.name
        .toLowerCase()
        .includes(searchValue);
    });
    displayDoctors(filteredDoctors);
});
specializationFilter.addEventListener("change", ()=>{
    const selected = specializationFilter.value;
    if(selected === "All"){
        displayDoctors(doctors);
        return;
    }
    const filteredDoctors = doctors.filter((doctor)=>{
        return doctor.specialization === selected;
    });
    displayDoctors(filteredDoctors);
});
function bookAppointment(doctorName){
    alert(
        "Appointment selected with " +
        doctorName
    );
    localStorage.setItem(
        "selectedDoctor",
        doctorName
    );
    window.location.href =
    "appointment.html";
}