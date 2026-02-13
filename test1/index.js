const form = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmError = document.getElementById("confirmError");
const successMessage = document.getElementById("successMessage");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clearErrors = () => {
	nameError.textContent = "";
	emailError.textContent = "";
	passwordError.textContent = "";
	confirmError.textContent = "";
};

const showSuccess = () => {
	successMessage.textContent = "Registration Successful";
	successMessage.classList.remove("hidden");
};

const hideSuccess = () => {
	successMessage.textContent = "";
	successMessage.classList.add("hidden");
};

form.addEventListener("submit", (event) => {
	event.preventDefault();
	clearErrors();
	hideSuccess();

	let isValid = true;

	if (!nameInput.value.trim()) {
		nameError.textContent = "Full name is required.";
		isValid = false;
	}

	if (!emailRegex.test(emailInput.value.trim())) {
		emailError.textContent = "Email is not valid.";
		isValid = false;
	}

	if (passwordInput.value.length < 8) {
		passwordError.textContent = "Password must be at least 8 characters.";
		isValid = false;
	}

	if (passwordInput.value !== confirmInput.value) {
		confirmError.textContent = "Password and confirmation do not match.";
		isValid = false;
	}

	if (isValid) {
		showSuccess();
		form.reset();
	}
});
