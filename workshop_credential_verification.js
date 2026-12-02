
const form = document.getElementById("workshopForm");
const successBox = document.getElementById("successBox");
const dob = document.getElementById("dob");

// LocalStorage key
const STORAGE_KEY = "ecoJourneyRegistrations";

// Get saved registrations
function getRegistrations() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

// Save a registration
function saveRegistration(registration) {
    const registrations = getRegistrations();

    registrations.push(registration);

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(registrations)
    );
}

// Display saved registrations
function displayRegistrations() {
    const list = document.getElementById("registrationList");
    const count = document.getElementById("registrationCount");

    if (!list || !count) return;

    const registrations = getRegistrations();

    count.textContent = "Total Registrations: " + registrations.length;
    list.replaceChildren();

    if (registrations.length === 0) {
        list.textContent = "No registrations saved yet.";
        return;
    }

    registrations.forEach((registration, index) => {
        const card = document.createElement("div");
        const heading = document.createElement("h3");
        const details = document.createElement("p");
        const date = document.createElement("p");
        const deleteButton = document.createElement("button");

        heading.textContent =
            registration.firstName + " " + registration.lastName;

        details.textContent =
            "Occupation: " + registration.occupation;

        date.textContent =
            "Registered: " + registration.date;

        deleteButton.type = "button";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function () {
            const saved = getRegistrations();

            saved.splice(index, 1);

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(saved)
            );

            displayRegistrations();
        });

        card.appendChild(heading);
        card.appendChild(details);
        card.appendChild(date);
        card.appendChild(deleteButton);

        list.appendChild(card);
    });
}

// Clear all saved registrations
const clearButton = document.getElementById("clearRegistrations");

if (clearButton) {
    clearButton.addEventListener("click", function () {
        if (confirm("Are you sure you want to delete all registrations?")) {
            localStorage.removeItem(STORAGE_KEY);
            displayRegistrations();
        }
    });
}

// Set today's date as the maximum date of birth
if (dob) {
    const today = new Date();
    const localDate =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    dob.max = localDate;
}

// Display validation messages
function setCustomError(field, message) {
    if (!field) return;

    let error = document.getElementById(field.id + "CustomError");

    if (!error) {
        error = document.createElement("small");
        error.id = field.id + "CustomError";
        error.style.color = "#d85d50";
        error.style.display = "block";
        error.style.marginTop = "5px";

        field.parentNode.appendChild(error);
    }

    error.textContent = message;
    error.style.display = message ? "block" : "none";
}

// Clear validation messages
function clearCustomError(field) {
    if (!field) return;

    const error = document.getElementById(field.id + "CustomError");

    if (error) {
        error.style.display = "none";
    }
}

// Change input border according to validation
function setFieldStatus(field, valid) {
    if (field) {
        field.style.borderColor = valid ? "" : "#d85d50";
    }
}

if (form) {
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const first = document.getElementById("firstName");
        const last = document.getElementById("lastName");
        const email = document.getElementById("email");
        const phone = document.getElementById("phone");
        const city = document.getElementById("city");
        const occupation = document.getElementById("occupation");
        const consent = document.getElementById("consent");

        const firstValue = first.value.trim();
        const lastValue = last.value.trim();
        const emailValue = email.value.trim();
        const phoneValue = phone.value.trim();
        const cityValue = city.value.trim();

        const namePattern = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;
        const cityPattern = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;
        const phonePattern = /^[6-9][0-9]{9}$/;

        // First name validation
        let firstOK = true;

        if (firstValue === "") {
            firstOK = false;
            setCustomError(first, "First name is required.");
        } else if (!namePattern.test(firstValue)) {
            firstOK = false;
            setCustomError(first, "Use letters only. Numbers and special symbols are not allowed.");
        } else if (firstValue.length < 2 || firstValue.length > 40) {
            firstOK = false;
            setCustomError(first, "First name must contain 2 to 40 characters.");
        } else {
            clearCustomError(first);
        }

        // Last name validation
        let lastOK = true;

        if (lastValue === "") {
            lastOK = false;
            setCustomError(last, "Last name is required.");
        } else if (!namePattern.test(lastValue)) {
            lastOK = false;
            setCustomError(last, "Use letters only. Numbers and special symbols are not allowed.");
        } else if (lastValue.length < 2 || lastValue.length > 40) {
            lastOK = false;
            setCustomError(last, "Last name must contain 2 to 40 characters.");
        } else {
            clearCustomError(last);
        }

        // Email validation
        let emailOK = true;

        if (emailValue === "") {
            emailOK = false;
            setCustomError(email, "Email address is required.");
        } else if (!email.validity.valid) {
            emailOK = false;
            setCustomError(email, "Please enter a valid email address.");
        } else {
            clearCustomError(email);
        }

        // Phone number validation
        let phoneOK = true;

        if (phoneValue === "") {
            phoneOK = false;
            setCustomError(phone, "Phone number is required.");
        } else if (!/^[0-9]+$/.test(phoneValue)) {
            phoneOK = false;
            setCustomError(phone, "Numbers only are allowed.");
        } else if (phoneValue.length !== 10) {
            phoneOK = false;
            setCustomError(phone, "Phone number must contain exactly 10 digits.");
        } else if (!phonePattern.test(phoneValue)) {
            phoneOK = false;
            setCustomError(phone, "Phone number must start with 6, 7, 8 or 9.");
        } else {
            clearCustomError(phone);
        }

        // City validation
        let cityOK = true;

        if (cityValue === "") {
            cityOK = false;
            setCustomError(city, "City is required.");
        } else if (!cityPattern.test(cityValue)) {
            cityOK = false;
            setCustomError(city, "Use letters only for the city name.");
        } else if (cityValue.length < 2 || cityValue.length > 50) {
            cityOK = false;
            setCustomError(city, "City name must contain 2 to 50 characters.");
        } else {
            clearCustomError(city);
        }

        // Date of birth validation
        let dobOK = true;

        if (!dob || dob.value === "") {
            dobOK = false;
            setCustomError(dob, "Date of birth is required.");
        } else {
            const today = new Date();
            const todayString =
                today.getFullYear() + "-" +
                String(today.getMonth() + 1).padStart(2, "0") + "-" +
                String(today.getDate()).padStart(2, "0");

            if (dob.value > todayString) {
                dobOK = false;
                setCustomError(dob, "Date of birth cannot be in the future.");
            } else {
                clearCustomError(dob);
            }
        }

        // Occupation validation
        const occupationOK = occupation && occupation.value !== "";

        if (!occupationOK) {
            setCustomError(occupation, "Please select your occupation.");
        } else {
            clearCustomError(occupation);
        }

        // Consent validation
        const consentOK = consent && consent.checked;

        if (!consentOK) {
            alert("Please accept the consent before registering.");
        }

        // Update input borders
        setFieldStatus(first, firstOK);
        setFieldStatus(last, lastOK);
        setFieldStatus(email, emailOK);
        setFieldStatus(phone, phoneOK);
        setFieldStatus(city, cityOK);
        setFieldStatus(dob, dobOK);
        setFieldStatus(occupation, occupationOK);

        // Stop if any required field is invalid
        if (
            !firstOK ||
            !lastOK ||
            !emailOK ||
            !phoneOK ||
            !cityOK ||
            !dobOK ||
            !occupationOK ||
            !consentOK
        ) {
            return;
        }
        
// Save registration in localStorage
const registration = {
    firstName: first.value.trim(),
    lastName: last.value.trim(),
    occupation: occupation.value,
    date: new Date().toLocaleString()
};

saveRegistration(registration);

// Refresh the registration list
displayRegistrations();


        // Show success message
        if (successBox) {
            successBox.innerHTML = `
                <strong>Registration Verified Successfully!</strong><br>
                All entered credentials are valid and the form has passed verification.
            `;

            successBox.style.display = "block";

            successBox.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }

        // Reset form after successful validation
        form.reset();

        setFieldStatus(first, true);
        setFieldStatus(last, true);
        setFieldStatus(email, true);
        setFieldStatus(phone, true);
        setFieldStatus(city, true);
        setFieldStatus(dob, true);
        setFieldStatus(occupation, true);
    });
}
// Load previously saved registrations
displayRegistrations();
