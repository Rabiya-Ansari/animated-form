const form = document.getElementById("form");
const name = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password"); // ✅ missing line
const nameErr = document.getElementById("nameErr");
const emailErr = document.getElementById("emailErr");
const passwordErr = document.getElementById("passwordErr");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Name validation
    const nameRegex = /^[a-zA-Z\s]+$/;
    if (!nameRegex.test(name.value)) {
        nameErr.innerHTML = "Invalid Name";
        name.style.border = "2px solid red";
    } else {
        nameErr.innerHTML = "";
        name.style.border = "2px solid green";
    }

    // Email validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email.value)) {
        emailErr.innerHTML = "Invalid Email";
        email.style.border = "2px solid red";
    } else {
        emailErr.innerHTML = "";
        email.style.border = "2px solid green";
    }

    // Password validation
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    if (!passwordRegex.test(password.value)) {
        passwordErr.innerHTML = "Password must be at least 8 characters, include letters and numbers";
        password.style.border = "2px solid red";
    } else {
        passwordErr.innerHTML = "";
        password.style.border = "2px solid green";
    }
});





//  Animations
const container = document.querySelector('.container')
const LoginLink = document.querySelector('.SignInLink')
const RegisterLink = document.querySelector('.SignUpLink')
RegisterLink.addEventListener('click', () => {
    container.classList.add('active')
})

LoginLink.addEventListener('click', () => {
    container.classList.remove('active')
})