document.addEventListener("DOMContentLoaded", () => {

    // ✅ Error helper functions (YOUR CODE)
    const showError = (input, message) => {
        const error = input.parentElement.querySelector(".error-msg");
        error.textContent = message;
    };

    const clearError = (input) => {
        const error = input.parentElement.querySelector(".error-msg");
        error.textContent = "";
    };

    // other JS code will come here 👇
});