// ITUS102 - Practical 5: HTML Forms, JavaScript Validation and RegEx
// Beginner version: keep simple statements on one line.

const form = document.getElementById("patientForm");
const fieldIds = ["patientName", "email", "mobile", "dob", "gender", "department", "appointmentDate", "password", "confirmPassword", "document", "consent"];
const namePattern = /^[A-Za-z][A-Za-z .'-]{1,49}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
const mobilePattern = /^[6-9][0-9]{9}$/;
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9\s])[^\s]{8,30}$/;

// Return the date in YYYY-MM-DD format using LOCAL time (not UTC).
function dateOffset(days){
    let date = new Date();
    date.setDate(date.getDate() + days);
    let year = date.getFullYear();
    let month = String(date.getMonth() + 1).padStart(2, "0");
    let day = String(date.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
}

// HTML5 minimum and maximum dates are set when the page opens.
document.getElementById("dob").max = dateOffset(0);
document.getElementById("appointmentDate").min = dateOffset(0);
document.getElementById("appointmentDate").max = dateOffset(90);

// Display an error near a particular field.
function showError(id, message){
    document.getElementById(id + "Error").textContent = message;
    document.querySelector('[data-field="' + id + '"]').classList.toggle("invalid", message !== "");
    let input = document.getElementById(id);
    if(id === "gender"){
        let genderField = document.querySelector('[data-field="gender"]');
        genderField.querySelector("fieldset").setAttribute("aria-invalid", message !== "" ? "true" : "false");
        genderField.querySelectorAll('input[name="gender"]').forEach(function(radio){ radio.setAttribute("aria-invalid", message !== "" ? "true" : "false"); });
    }else if(input){
        input.setAttribute("aria-invalid", message !== "" ? "true" : "false");
    }
}

// Password strength checks: all five must be satisfied.
function passwordChecks(value){
    return {
        length: value.length >= 8 && value.length <= 30,
        lower: /[a-z]/.test(value),
        upper: /[A-Z]/.test(value),
        digit: /[0-9]/.test(value),
        special: /[^A-Za-z0-9\s]/.test(value)
    };
}

function updatePasswordStrength(){
    let value = document.getElementById("password").value;
    let checks = passwordChecks(value);
    let names = ["length", "lower", "upper", "digit", "special"];
    let count = names.filter(function(key){ return checks[key]; }).length;

    names.forEach(function(key){ document.getElementById("rule" + key.charAt(0).toUpperCase() + key.slice(1)).classList.toggle("ok", checks[key]); });
    document.getElementById("strengthFill").style.width = (value ? count * 20 : 0) + "%";
    document.getElementById("strengthFill").style.background = count === 5 ? "#2b8a43" : count >= 3 ? "#e0a02b" : "#cb4242";
    document.getElementById("strengthText").textContent = "Password strength: " + (!value ? "Not entered" : count === 5 && !/\s/.test(value) ? "Strong (all rules passed)" : count >= 3 ? "Medium - more rules needed" : "Weak");
}

// Validate ONE field. Empty string means no error.
function validateField(id){
    let input = document.getElementById(id);
    let value = input ? input.value.trim() : "";
    let message = "";

    switch(id){
        case "patientName":
            if(!value){ message = "Please enter the patient's full name."; }
            else if(!namePattern.test(value)){ message = "Use 2–50 letters; spaces, dot, apostrophe and hyphen are allowed."; }
            break;
        case "email":
            if(!value){ message = "Please enter an email address."; }
            else if(!emailPattern.test(value)){ message = "Enter a valid email, e.g. asha@example.com."; }
            break;
        case "mobile":
            if(!value){ message = "Please enter a mobile number."; }
            else if(!mobilePattern.test(value)){ message = "Enter exactly 10 digits, starting with 6, 7, 8 or 9."; }
            break;
        case "dob":
            if(!value){ message = "Please select a date of birth."; }
            else if(value < "1900-01-01" || value > dateOffset(0)){ message = "Date of birth must be between 1900 and today."; }
            break;
        case "gender":
            if(!document.querySelector('input[name="gender"]:checked')){ message = "Please select a gender."; }
            break;
        case "department":
            if(!value){ message = "Please select a department."; }
            break;
        case "appointmentDate":
            if(!value){ message = "Please select an appointment date."; }
            else if(value < dateOffset(0) || value > dateOffset(90)){ message = "Choose a date between today and the next 90 days."; }
            break;
        case "password":
            if(!input.value){ message = "Please create a password."; }
            else if(!passwordPattern.test(input.value)){ message = "Need 8–30 characters with uppercase, lowercase, number, symbol and no spaces."; }
            break;
        case "confirmPassword":
            if(!input.value){ message = "Please confirm your password."; }
            else if(input.value !== document.getElementById("password").value){ message = "Both passwords must match."; }
            break;
        case "document":
            if(input.files.length > 0){
                let file = input.files[0];
                let allowedExtension = /\.(pdf|jpg|jpeg|png)$/i.test(file.name);
                let allowedType = !file.type || ["application/pdf", "image/jpeg", "image/png"].includes(file.type);
                if(!allowedExtension || !allowedType){ message = "Select only a PDF, JPG or PNG document."; }
                else if(file.size > 2 * 1024 * 1024){ message = "The document must be 2 MB or smaller."; }
            }
            break;
        case "consent":
            if(!input.checked){ message = "Please confirm the information is correct."; }
            break;
    }

    showError(id, message);
    return message === "";
}

// Validate all mandatory fields, including the optional file if provided.
function validateAll(){
    let valid = true;
    fieldIds.forEach(function(id){ if(!validateField(id)){ valid = false; } });
    return valid;
}

// Normalize only appropriate TEXT fields. Do not change a password automatically.
function cleanInputs(){
    let name = document.getElementById("patientName");
    let email = document.getElementById("email");
    let mobile = document.getElementById("mobile");
    name.value = name.value.trim().replace(/\s+/g, " ");
    email.value = email.value.trim();
    mobile.value = mobile.value.trim();
}

function setFormMessage(text, kind){
    let box = document.getElementById("formResult");
    box.className = "message" + (kind ? " " + kind : "");
    box.textContent = text; // textContent is safer than innerHTML for user data.
}

function clearErrors(){
    fieldIds.forEach(function(id){ showError(id, ""); });
    setFormMessage("Fill the form and select “Validate & Submit Demo Registration”.", "");
}

// Live feedback when the student types, changes a choice, or picks a file.
fieldIds.forEach(function(id){
    if(id === "gender"){
        document.querySelectorAll('input[name="gender"]').forEach(function(radio){ radio.addEventListener("change", function(){ validateField("gender"); }); });
    }else{
        let field = document.getElementById(id);
        field.addEventListener("input", function(){ validateField(id); });
        field.addEventListener("change", function(){ validateField(id); });
    }
});

document.getElementById("password").addEventListener("input", function(){
    updatePasswordStrength();
    // Recheck confirmation only after the user has entered a confirmation value.
    if(document.getElementById("confirmPassword").value){ validateField("confirmPassword"); }
});

// Submit: always stay on this educational page. Report success only if valid.
form.addEventListener("submit", function(event){
    event.preventDefault();
    cleanInputs();
    if(!validateAll()){
        setFormMessage("Registration NOT accepted. Correct the highlighted errors and try again.", "failure");
        return;
    }

    let name = document.getElementById("patientName").value;
    let department = document.getElementById("department").value;
    let date = document.getElementById("appointmentDate").value;
    setFormMessage("VALID DEMO REGISTRATION ✓ | Name: " + name + " | Department: " + department + " | Appointment: " + date + " | No information was sent or saved.", "success");
});

form.addEventListener("reset", function(){
    if(form.dataset.loadingSample === "yes"){ return; }
    setTimeout(function(){ clearErrors(); updatePasswordStrength(); }, 0);
});
updatePasswordStrength();

// Interactive teaching demo helpers: these execute only when sample buttons exist.
function fillSample(type){
    form.dataset.loadingSample = "yes";
    form.reset();
    delete form.dataset.loadingSample;
    clearErrors();

    if(type !== "empty"){
        document.getElementById("patientName").value = type === "invalid" ? "Asha123" : type === "boundary" ? "Al" : "Asha Patel";
        document.getElementById("email").value = type === "invalid" ? "not-an-email" : type === "boundary" ? "a@b.co" : "asha@example.com";
        document.getElementById("mobile").value = type === "invalid" ? "12345" : type === "boundary" ? "6000000000" : "9876543210";
        document.getElementById("dob").value = type === "invalid" ? dateOffset(10) : type === "boundary" ? dateOffset(0) : "2002-03-18";
        document.getElementById("appointmentDate").value = type === "invalid" ? dateOffset(-1) : type === "boundary" ? dateOffset(0) : dateOffset(7);
        document.getElementById("department").value = type === "invalid" ? "" : "General Medicine";
        document.getElementById("password").value = type === "invalid" ? "abc" : type === "boundary" ? "Aa1@aaaa" : "Demo@1234";
        document.getElementById("confirmPassword").value = type === "invalid" ? "wrong" : document.getElementById("password").value;
        document.getElementById("consent").checked = type !== "invalid";
        if(type !== "invalid"){ document.querySelector('input[name="gender"][value="Female"]').checked = true; }
    }

    updatePasswordStrength();
    let isValid = validateAll();
    let expected = type === "valid" || type === "boundary";
    let names = {valid:"Valid input", invalid:"Invalid input", boundary:"Boundary input", empty:"Empty input"};
    let testBox = document.getElementById("testResult");
    if(testBox){ testBox.className = "message " + (isValid === expected ? "success" : "failure"); testBox.textContent = names[type] + " — Expected: " + (expected ? "PASS" : "FAIL") + " | Actual: " + (isValid ? "PASS" : "FAIL") + " | " + (isValid === expected ? "Correct result." : "Unexpected result."); }
}

document.querySelectorAll("[data-sample]").forEach(function(button){ button.addEventListener("click", function(){ fillSample(this.dataset.sample); }); });

// Compare HTML5 built-in validity against the custom JavaScript checks.
const nativeButton = document.getElementById("checkNative");
if(nativeButton){
    nativeButton.addEventListener("click", function(){
        let nativeValid = form.checkValidity();
        let customValid = validateAll();
        document.getElementById("nativeResult").textContent = "HTML5 checkValidity(): " + (nativeValid ? "PASS" : "FAIL") + " | JavaScript RegEx validation: " + (customValid ? "PASS" : "FAIL") + ". The two sets of rules can differ.";
    });
}

// Mini RegEx playground: type a value and test one of our four regular expressions.
const regexButton = document.getElementById("testRegex");
if(regexButton){
    regexButton.addEventListener("click", function(){
        let type = document.getElementById("regexType").value;
        let value = document.getElementById("regexInput").value;
        let patterns = {name:namePattern, email:emailPattern, mobile:mobilePattern, password:passwordPattern};
        let pattern = patterns[type];
        let passed = pattern.test(value);
        document.getElementById("regexResult").textContent = "Expression: " + pattern + " | Test result: " + (passed ? "PASS ✓" : "FAIL ✗");
    });
}
