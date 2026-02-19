// ================= LOGIN VALIDATION =================
const loginForm = document.getElementById("loginForm");
const loginPasswordInput = document.getElementById('loginPassword');
const toggleLoginPassword = document.getElementById('togglePassword');

// Show/Hide Password for Login
if (toggleLoginPassword) {
    toggleLoginPassword.addEventListener('click', () => {
        const type = loginPasswordInput.type === 'password' ? 'text' : 'password';
        loginPasswordInput.type = type;
        toggleLoginPassword.textContent = type === 'password' ? '👁️' : '🙈';
    });
}

// Login Form Submission
if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = loginPasswordInput.value.trim();

        if (!email.includes("@")) {
            alert("Please enter a valid email address");
            return;
        }

        if (password.length < 6) {
            alert("Password must be at least 6 characters long");
            return;
        }

        alert("Login Successful!");
        // Call your backend API here
    });
}

// ================= SIGNUP VALIDATION =================
const signupForm = document.getElementById("signupForm");
const signupPasswordInput = document.getElementById('signupPassword');
const toggleSignupPassword = document.getElementById('toggleSignupPassword');

// Show/Hide Password for Signup
if (toggleSignupPassword) {
    toggleSignupPassword.addEventListener('click', () => {
        const type = signupPasswordInput.type === 'password' ? 'text' : 'password';
        signupPasswordInput.type = type;
        toggleSignupPassword.textContent = type === 'password' ? '👁️' : '🙈';
    });
}

// Signup Form Submission
if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("signupEmail").value.trim();
        const password = signupPasswordInput.value.trim();
        const agreeTerms = document.getElementById("agreeTerms")?.checked || false;

        if (name.length < 3) {
            alert("Name must contain at least 3 characters");
            return;
        }

        if (!email.includes("@")) {
            alert("Please enter a valid email address");
            return;
        }

        if (password.length < 6) {
            alert("Password must be at least 6 characters long");
            return;
        }

        if (!agreeTerms) {
            alert("You must agree to the Terms & Conditions");
            return;
        }

        alert("Signup Successful!");
        // Call your backend API here
    });
}
