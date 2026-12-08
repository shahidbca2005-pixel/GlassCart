// GET HTML ELEMENTS
const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const formTitle = document.getElementById("formTitle");
const formDescription = document.getElementById("formDescription");

const goSignup = document.getElementById("goSignup");
const goLogin = document.getElementById("goLogin");


// SHOW LOGIN FORM
function showLogin() {

    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");

    loginTab.classList.add("active");
    signupTab.classList.remove("active");

    formTitle.textContent = "Welcome Back!";

    formDescription.textContent =
        "Login to continue your shopping journey.";
}


// SHOW SIGNUP FORM
function showSignup() {

    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    signupTab.classList.add("active");
    loginTab.classList.remove("active");

    formTitle.textContent = "Create Account";

    formDescription.textContent =
        "Join GlassCart and discover something amazing.";
}


// LOGIN AND SIGNUP TAB BUTTONS
loginTab.addEventListener("click", showLogin);
signupTab.addEventListener("click", showSignup);


// CREATE ACCOUNT LINK
goSignup.addEventListener("click", function(event) {

    event.preventDefault();

    showSignup();

});


// LOGIN HERE LINK
goLogin.addEventListener("click", function(event) {

    event.preventDefault();

    showLogin();

});


// PASSWORD VISIBILITY
function togglePassword(inputId, icon) {

    const input = document.getElementById(inputId);

    if (input.type === "password") {

        input.type = "text";

        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");

    } else {

        input.type = "password";

        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");

    }

}


// CREATE ACCOUNT FUNCTION
signupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = signupForm.querySelector('input[type="text"]').value;

    const email = signupForm.querySelector('input[type="email"]').value;

    const password = document.getElementById("signupPassword").value;

    const confirmPassword = document.getElementById("confirmPassword").value;


    // CHECK PASSWORD
    if (password !== confirmPassword) {

        alert("Passwords do not match!");

        return;

    }


    // GET EXISTING ACCOUNT
    const existingUser = JSON.parse(localStorage.getItem("glassCartUser"));


    if (existingUser && existingUser.email === email) {

        alert("This email is already registered!");

        return;

    }


    // SAVE DEMO ACCOUNT
    const user = {

        name: name,
        email: email,
        password: password

    };

    localStorage.setItem("glassCartUser", JSON.stringify(user));


    alert("Account created successfully! Welcome to GlassCart, " + name);


    // RESET FORM
    signupForm.reset();


    // RETURN TO LOGIN
    showLogin();

    loginForm.querySelector('input[type="email"]').value = email;

});


// LOGIN FUNCTION
loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = loginForm.querySelector('input[type="email"]').value;

    const password = document.getElementById("loginPassword").value;


    // GET REGISTERED USER
    const user = JSON.parse(localStorage.getItem("glassCartUser"));


    if (!user) {

        alert("No account found! Please create an account first.");

        return;

    }

    // VERIFY LOGIN DETAILS
if (user.email === email && user.password === password) {

    sessionStorage.setItem("glassCartLoggedIn", "true");

    window.location.href = "transition.html";





}
     else {

        alert("Incorrect email or password!");

    }

});
