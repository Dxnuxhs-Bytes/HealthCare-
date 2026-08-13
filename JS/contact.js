const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("message");
const contactMessage =
document.getElementById("contactMessage");
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    validateContactForm();
});
function validateContactForm() {
    if (nameInput.value.trim() === "") {
        alert("Please enter your name.");
        return;
    }
    if (!emailInput.value.includes("@") ||
        !emailInput.value.includes(".")) {
        alert("Please enter a valid email address.");
        return;
    }
    if (!/^[0-9]{10}$/.test(phoneInput.value)) {
        alert("Phone number must contain exactly 10 digits.");
        return;
    }
    if (subjectInput.value.trim() === "") {
        alert("Please enter the subject.");
        return;
    }
    if (messageInput.value.trim() === "") {
        alert("Please enter your message.");
        return;
    }
    saveMessage();
}
function saveMessage() {
    const message = {
        name: nameInput.value,
        email: emailInput.value,
        phone: phoneInput.value,
        subject: subjectInput.value,
        message: messageInput.value
    };
    let messages = JSON.parse(
        localStorage.getItem("contactMessages")
    ) || [];
    messages.push(message);
    localStorage.setItem(
        "contactMessages",
        JSON.stringify(messages)
    );
    showNotification();
    contactForm.reset();
}
function showNotification() {
    contactMessage.classList.add("show");
    setTimeout(function () {
        contactMessage.classList.remove("show");
    }, 3000);
}
const savedMessages = JSON.parse(
    localStorage.getItem("contactMessages")
);
if (savedMessages) {
    console.log("Saved Contact Messages");
    console.table(savedMessages);
}