// r.js

// Get DOM elements
const contactForm = document.getElementById("contactForm");
const msg = document.getElementById("msg");

// Listen for form submit
contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    // Clear previous message
    msg.innerText = "";

    // Validation
    if (name === "" || email === "") {
        showMessage("❌ Please fill all fields", "red");
        return;
    }

    // Better email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showMessage("❌ Please enter a valid email address", "red");
        return;
    }

    // Simulate loading (real-world feel)
    showMessage("⏳ Sending message...", "blue");

    setTimeout(() => {
        showMessage(`✅ Thank you, ${name}! We will contact you soon.`, "green");
        contactForm.reset();
    }, 1000);
});

// Reusable function for messages
function showMessage(text, color) {
    msg.innerText = text;
    msg.style.color = color;

    // Auto-hide after 3 seconds
    setTimeout(() => {
        msg.innerText = "";
    }, 3000);
}