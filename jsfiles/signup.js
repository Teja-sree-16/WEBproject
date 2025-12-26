document.addEventListener('DOMContentLoaded', () => {
    
    const signupForm = document.querySelector('.signup-form');
    const fullNameInput = document.getElementById('full-name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    const termsCheckbox = document.getElementById('terms');

    
    signupForm.addEventListener('submit', function(event) {
        
        event.preventDefault();

        
        if (passwordInput.value.length < 8) {
            alert("Password must be at least 8 characters long.");
            passwordInput.focus();
            return;
        }

        
        if (passwordInput.value !== confirmPasswordInput.value) {
            alert("Passwords do not match. Please try again.");
            confirmPasswordInput.value = ""; 
            confirmPasswordInput.focus();
            return;
        }

       
        if (!termsCheckbox.checked) {
            alert("You must agree to the Terms & Conditions.");
            return;
        }

       
        const userData = {
            name: fullNameInput.value,
            email: emailInput.value,
            role: document.getElementById('role').value,
            password: passwordInput.value
        };

        console.log("Registration Successful:", userData);
        alert(`Welcome, ${fullNameInput.value}! Your account has been created.`);
        
        
        signupForm.reset();
    });
});