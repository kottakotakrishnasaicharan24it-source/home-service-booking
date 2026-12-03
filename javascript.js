// ======================================
// HOME SERVICE BOOKING WEBSITE
// JavaScript Functionality
// ======================================


// 1. Select Service
const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach((card) => {
    card.addEventListener("click", function () {

        // Remove selection from all cards
        serviceCards.forEach((item) => {
            item.classList.remove("selected");
        });

        // Select clicked service
        this.classList.add("selected");

        // Get selected service name
        const serviceName = this.querySelector("h3").textContent;

        // Display selected service in booking form
        const serviceInput = document.getElementById("service");

        if (serviceInput) {
            serviceInput.value = serviceName;
        }

        alert(serviceName + " service selected successfully!");
    });

    // Keyboard accessibility
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");

    card.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            this.click();
        }
    });
});


// 2. Booking Form Validation
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get form values
        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const address = document.getElementById("address").value.trim();
        const service = document.getElementById("service").value;
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;

        // Check empty fields
        if (!name || !phone || !address || !service || !date || !time) {
            alert("Please fill in all the required fields.");
            return;
        }

        // Validate phone number (10 digits)
        const phonePattern = /^[6-9]\d{9}$/;

        if (!phonePattern.test(phone)) {
            alert("Please enter a valid 10-digit Indian mobile number.");
            return;
        }

        // Validate booking date
        const selectedDate = new Date(date + "T00:00:00");
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            alert("Please select today or a future date.");
            return;
        }

        // Booking confirmation
        const confirmation = document.getElementById("confirmation");

        confirmation.innerHTML = `
            <h3>Booking Submitted Successfully!</h3>
            <p><strong>Name:</strong> ${escapeHTML(name)}</p>
            <p><strong>Phone:</strong> ${escapeHTML(phone)}</p>
            <p><strong>Address:</strong> ${escapeHTML(address)}</p>
            <p><strong>Service:</strong> ${escapeHTML(service)}</p>
            <p><strong>Date:</strong> ${escapeHTML(date)}</p>
            <p><strong>Time:</strong> ${escapeHTML(time)}</p>
            <p>Thank you for choosing HomeEase!</p>
        `;

        confirmation.style.display = "block";

        // Reset form
        bookingForm.reset();

        // Remove previous service selection
        serviceCards.forEach((card) => {
            card.classList.remove("selected");
        });

    });

}


// 3. Prevent HTML injection in confirmation
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}


// 4. Accessibility - Increase Font Size
let fontSize = 16;

const increaseButton = document.getElementById("increaseFont");
const decreaseButton = document.getElementById("decreaseFont");

if (increaseButton) {
    increaseButton.addEventListener("click", function () {
        fontSize = Math.min(fontSize + 2, 24);
        document.documentElement.style.fontSize = fontSize + "px";
    });
}

if (decreaseButton) {
    decreaseButton.addEventListener("click", function () {
        fontSize = Math.max(fontSize - 2, 12);
        document.documentElement.style.fontSize = fontSize + "px";
    });
}


// 5. Accessibility - High Contrast Mode
const contrastButton = document.getElementById("contrastButton");

if (contrastButton) {
    contrastButton.addEventListener("click", function () {

        document.body.classList.toggle("high-contrast");

        const enabled = document.body.classList.contains("high-contrast");

        contrastButton.setAttribute("aria-pressed", String(enabled));
        contrastButton.textContent = enabled
            ? "Disable High Contrast"
            : "Enable High Contrast";
    });
}


// 6. Accessibility - Text to Speech
const speakButton = document.getElementById("speakButton");
const stopSpeechButton = document.getElementById("stopSpeechButton");

if (speakButton && "speechSynthesis" in window) {

    speakButton.addEventListener("click", function () {

        const text = document.getElementById("bookingForm");

        if (!text) {
            alert("Booking form is not available.");
            return;
        }

        const speech = new SpeechSynthesisUtterance(
            text.innerText
        );

        speech.lang = "en-IN";
        speech.rate = 1;

        window.speechSynthesis.speak(speech);
    });

} else if (speakButton) {
    speakButton.disabled = true;
    speakButton.textContent = "Speech Not Supported";
}

if (stopSpeechButton && "speechSynthesis" in window) {
    stopSpeechButton.addEventListener("click", function () {
        window.speechSynthesis.cancel();
    });
}

