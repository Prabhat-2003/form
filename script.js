// Select form and fields
const form = document.querySelector(".form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

// Function to show error
function showError(input, message) {
    let error = input.parentElement.querySelector(".error");
    if (!error) {
        error = document.createElement("div");
        error.className = "error";
        error.style.color = "red";
        error.style.fontSize = "13px";
        error.style.marginTop = "3px";
        input.parentElement.appendChild(error);
    }
    error.textContent = message;
}

// Function to clear error
function clearError(input) {
    const error = input.parentElement.querySelector(".error");
    if (error) {
        error.textContent = "";
    }
}

// Email validation regex
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Handle form submission
form.addEventListener("submit", function (e) {
    e.preventDefault(); // Stop default form action

    let isValid = true;

    // Validate name
    if (nameInput.value.trim() === "") {
        showError(nameInput, "Name is required");
        isValid = false;
    } else {
        clearError(nameInput);
    }

    // Validate email
    if (emailInput.value.trim() === "") {
        showError(emailInput, "Email is required");
        isValid = false;
    } else if (!isValidEmail(emailInput.value.trim())) {
        showError(emailInput, "Please enter a valid email");
        isValid = false;
    } else {
        clearError(emailInput);
    }

    // Validate message
    if (messageInput.value.trim() === "") {
        showError(messageInput, "Message is required");
        isValid = false;
    } else {
        clearError(messageInput);
    }

    // If all valid
    if (isValid) {
        alert("✅ Form submitted successfully!");
        form.reset();
    }
});
