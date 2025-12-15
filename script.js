document.addEventListener("DOMContentLoaded", function () {

    const fname = document.getElementById("fname");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const country = document.getElementById("country");
    const terms = document.getElementById("terms");
    const submitBtn = document.getElementById("submitBtn");
    const form = document.getElementById("regForm");

    function showError(id, message) {
        const container = document.getElementById(id);
        container.innerHTML = "";
        const p = document.createElement("p");
        p.textContent = message;
        p.classList.add("error");
        container.appendChild(p);
    }

    function clearError(id) {
        document.getElementById(id).innerHTML = "";
    }

    function validateForm() {
        let valid = true;

        if (fname.value.length < 5) {
            showError("fnameError", "First name must be at least 5 characters");
            valid = false;
        } else {
            clearError("fnameError");
        }

        if (!email.value.includes("@")) {
            showError("emailError", "Email must contain @");
            valid = false;
        } else {
            clearError("emailError");
        }

        const passwordRegex = /^(?=.*[A-Z]).{8,}$/;
        if (!passwordRegex.test(password.value)) {
            showError("passwordError", "Password must be 8 chars & 1 uppercase");
            valid = false;
        } else {
            clearError("passwordError");
        }

        if (password.value !== confirmPassword.value || confirmPassword.value === "") {
            showError("confirmPasswordError", "Passwords do not match");
            valid = false;
        } else {
            clearError("confirmPasswordError");
        }

        const genderSelected = document.querySelector('input[name="gender"]:checked');
        if (!genderSelected) {
            showError("genderError", "Please select gender");
            valid = false;
        } else {
            clearError("genderError");
        }

        if (country.value === "") {
            showError("countryError", "Please select a country");
            valid = false;
        } else {
            clearError("countryError");
        }

        if (!terms.checked) {
            showError("termsError", "You must accept terms");
            valid = false;
        } else {
            clearError("termsError");
        }

        submitBtn.disabled = !valid;
    }

    document.querySelectorAll("input, select").forEach(el => {
        el.addEventListener("input", validateForm);
        el.addEventListener("change", validateForm);
    });

 form.addEventListener("submit", function (e) {
    e.preventDefault();
    validateForm();

    if (!submitBtn.disabled) {
        createSummary();      
        form.reset();         
        submitBtn.disabled = true; 
    }
});


    function createSummary() {

        const oldSummary = document.getElementById("summary");
        if (oldSummary) {
            oldSummary.remove();
        }

        const summaryDiv = document.createElement("div");
        summaryDiv.id = "summary";

        const heading = document.createElement("h3");
        heading.textContent = "Registration Summary";

        const nameP = document.createElement("p");
        nameP.textContent = "Name: " + fname.value;

        const emailP = document.createElement("p");
        emailP.textContent = "Email: " + email.value;

        const countryP = document.createElement("p");
        countryP.textContent = "Country: " + country.value;

        const genderSelected = document.querySelector('input[name="gender"]:checked');
        const genderP = document.createElement("p");
        genderP.textContent = "Gender: " + genderSelected.value;

        summaryDiv.appendChild(heading);
        summaryDiv.appendChild(nameP);
        summaryDiv.appendChild(emailP);
        summaryDiv.appendChild(countryP);
        summaryDiv.appendChild(genderP);

        document.body.appendChild(summaryDiv);
    }

});
