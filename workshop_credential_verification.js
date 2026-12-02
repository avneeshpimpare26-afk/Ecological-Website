const form = document.getElementById("workshopForm");
const successBox = document.getElementById("successBox");
const dob = document.getElementById("dob");

if (dob) {
    const today = new Date();
    dob.max = today.toISOString().split("T")[0];
}

function showError(id, show) {
    const el = document.getElementById(id);
    if (el) {
        el.style.display = show ? "block" : "none";
    }
}
function setFieldStatus(field, valid) {
    if (field) {
        field.style.borderColor = valid ? "" : "#d85d50";
    }
}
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

function clearCustomError(field) {
    if (!field) return;

    const error = document.getElementById(field.id + "CustomError");

    if (error) {
        error.style.display = "none";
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
        const consent = document.getElementById("consent");

        const firstValue = first.value.trim();
        const lastValue = last.value.trim();
        const emailValue = email.value.trim();
        const phoneValue = phone.value.trim();
        const cityValue = city.value.trim();
         
        const namePattern = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;

        const cityPattern = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;

        const phonePattern = /^[6-9][0-9]{9}$/;

        let firstOK = true;

        if (firstValue === "") {
            firstOK = false;
            setCustomError(first, "First name is required.");
        } 
        else if (!namePattern.test(firstValue)) {
            firstOK = false;
            setCustomError(
                first,
                "Wrong first name. Use letters only. Numbers and special symbols are not allowed."
            );
        } 
        else if (firstValue.length < 2) {
            firstOK = false;
            setCustomError(
                first,
                "First name must contain at least 2 letters."
            );
        } 
        else if (firstValue.length > 40) {
            firstOK = false;
            setCustomError(
                first,
                "First name must not contain more than 40 characters."
            );
        }
         else {
            clearCustomError(first);
        }

        let lastOK = true;

        if (lastValue === "") {
            lastOK = false;
            setCustomError(last, "Last name is required.");
        } 
        else if (!namePattern.test(lastValue)) {
            lastOK = false;
            setCustomError(
                last,
                "Wrong last name. Use letters only. Numbers and special symbols are not allowed."
            );
        } 
        else if (lastValue.length < 2) {
            lastOK = false;
            setCustomError(
                last,
                "Last name must contain at least 2 letters."
            );
        } 
        else if (lastValue.length > 40) {
            lastOK = false;
            setCustomError(
                last,
                "Last name must not contain more than 40 characters."
            );
        }
         else {
            clearCustomError(last);
        }

        let emailOK = true;

        if (emailValue === "") {
            emailOK = false;
            setCustomError(email, "Email address is required.");
        } 
        else if (!email.validity.valid) {
            emailOK = false;
            setCustomError(
                email,
                "Wrong email address. Please enter a valid email such as example@gmail.com."
            );
        } 
        else {
            clearCustomError(email);
        }

        let phoneOK = true;

        if (phoneValue === "") {
            phoneOK = false;
            setCustomError(phone, "Phone number is required.");
        } else if (!/^[0-9]+$/.test(phoneValue)) {
            phoneOK = false;
            setCustomError(
                phone,
                "Wrong phone number. Numbers only are allowed."
            );
        } else if (phoneValue.length !== 10) {
            phoneOK = false;
            setCustomError(
                phone,
                "Phone number must contain exactly 10 digits."
            );
        } else if (!phonePattern.test(phoneValue)) {
            phoneOK = false;
            setCustomError(
                phone,
                "Wrong phone number. It must start with 6, 7, 8 or 9."
            );
        } else {
            clearCustomError(phone);
        }

        let cityOK = true;

        if (cityValue === "") {
            cityOK = false;
            setCustomError(city, "City is required.");
        } else if (!cityPattern.test(cityValue)) {
            cityOK = false;
            setCustomError(
                city,
                "Wrong city name. Use letters only. Numbers and special symbols are not allowed."
            );
        } else if (cityValue.length < 2) {
            cityOK = false;
            setCustomError(
                city,
                "City name must contain at least 2 letters."
            );
        } else if (cityValue.length > 50) {
            cityOK = false;
            setCustomError(
                city,
                "City name must not contain more than 50 characters."
            );
        } else {
            clearCustomError(city);
        }

        let dobOK = true;

        if (!dob || dob.value === "") {
            dobOK = false;

            if (dob) {
                setCustomError(
                    dob,
                    "Date of birth is required."
                );
            }
        } else {
            const selectedDOB = new Date(dob.value + "T00:00:00");
            const currentDate = new Date();

            currentDate.setHours(23, 59, 59, 999);

            if (selectedDOB > currentDate) {
                dobOK = false;
                setCustomError(
                    dob,
                    "Wrong date of birth. Date of birth cannot be in the future."
                );
            } else {
                clearCustomError(dob);
            }
        }

        const consentOK = consent && consent.checked;

        if (!consentOK) {
            alert("Please accept the consent before registering.");
        }

        setFieldStatus(first, firstOK);
        setFieldStatus(last, lastOK);
        setFieldStatus(email, emailOK);
        setFieldStatus(phone, phoneOK);
        setFieldStatus(city, cityOK);
        setFieldStatus(dob, dobOK);

        if (
            !firstOK ||
            !lastOK ||
            !emailOK ||
            !phoneOK ||
            !cityOK ||
            !dobOK ||
            !consentOK
        )
         {
            return;
        }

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

        form.reset();
        setFieldStatus(first, true);
        setFieldStatus(last, true);
        setFieldStatus(email, true);
        setFieldStatus(phone, true);
        setFieldStatus(city, true);
        setFieldStatus(dob, true);
    });
  }
}