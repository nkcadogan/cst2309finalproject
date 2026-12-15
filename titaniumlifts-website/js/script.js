const form = document.getElementById("registration");

// Only runs if the page has the form in it.
if (form) {
        form.addEventListener("submit", function(event) {
            event.preventDefault();

            // Declaring variables and assigning them values from the form.
            const fName = document.getElementById("fName").value;
            const lName = document.getElementById("lName").value;
            const email = document.getElementById("email").value;
            const phone = document.getElementById("phone").value;
            const age = document.getElementById("age").value;
            const plan = document.getElementById("plan").value;
            const goals = document.getElementById("goals").value;
            const date = document.getElementById("start").value;
            const eName = document.getElementById("eName").value;
            const jName = document.getElementById("jName").value;
            const ePhone = document.getElementById("ePhone").value;
            const agree = document.getElementById("agree").checked;
            const minAge = 16;
            const maxAge = 99;

            const fNameErr = document.getElementById("fname-error");
            const lNameErr = document.getElementById("lname-error");
            const emailErr = document.getElementById("email-error");
            const phoneErr = document.getElementById("phone-error");
            const ageErr = document.getElementById("age-error");
            const planErr = document.getElementById("plan-error");
            const goalsErr = document.getElementById("goals-error");
            const dateErr = document.getElementById("date-error");
            const eNameErr = document.getElementById("ename-error");
            const jNameErr = document.getElementById("jname-error");
            const ePhoneErr = document.getElementById("ephone-error");
            const agreeErr = document.getElementById("agree-error");

            
            // Uses let and not const so that the form doesn't submit when there is an error.
            let isValid = true;

            // Checks if the fields below are valid before submission.
            if (fName === "") {
                fNameErr.textContent = "Please enter your first name.";
                isValid = false;
            }
            // So that the error message will disappear when the field is valid.
            else {
                fNameErr.style.display = 'none';
            }

            if (lName === "") {
                lNameErr.textContent = "Please enter your last name.";
                isValid = false;
            }
            else {
                lNameErr.style.display = 'none';
            }

            // If the email field is empty or fails the correct format test the error msg will appear.
            if (email === "" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                emailErr.textContent = "Please enter a valid email like name@domain.com.";
                isValid = false;
            }
            else {
                emailErr.style.display = 'none';
            }

            // The same will happen for the phone field just like the email field.
            if (phone === "" || !/^(\d{3}-|\(\d{3}\) ?)\d{3}-\d{4}$/.test(phone)) {
                phoneErr.textContent = "Phone number format is 555-123-4567.";
                isValid = false;
            }
            else {
                phoneErr.style.display = 'none';
            }

            if (age === "" || age < minAge || age > maxAge) {
                ageErr.textContent = "Please enter a valid age.";
                isValid = false;
            }
            else {
                ageErr.style.display = 'none';
            }

            if (plan === "") {
                planErr.textContent = "Please choose a membership plan.";
                isValid = false;
            }
            else {
                planErr.style.display = 'none';
            }

            if (goals === "") {
                goalsErr.textContent = "Please enter your fitness goals.";
                isValid = false;
            }
            else {
                goalsErr.style.display = 'none';
            }

            if (!date) {
                dateErr.textContent = "Please choose your start date.";
                isValid = false;
            }
            else {
                dateErr.style.display = 'none';
            }

            if (eName === "") {
                eNameErr.textContent = "Please enter your E.C. first name.";
                isValid = false;
            }
            else {
                eNameErr.style.display = 'none';
            }

            if (jName === "") {
                jNameErr.textContent = "Please enter your E.C. last name.";
                isValid = false;
            }
            else {
                jNameErr.style.display = 'none';
            }

            if (ePhone === "" || !/^(\d{3}-|\(\d{3}\) ?)\d{3}-\d{4}$/.test(ePhone)) {
                ePhoneErr.textContent = "Phone number format is 555-123-4567.";
                isValid = false;
            }
            else {
                ePhoneErr.style.display = 'none';
            }

            if (!agree) {
                agreeErr.textContent = "Please agree to our membership terms.";
                isValid = false;
            }
            else {
                agreeErr.style.display = 'none';
            }

            // If isValid is true it will display a window alert and reset the form.
            if (isValid) {
                window.alert("Welcome to Titanium Lifts");
                form.reset();
                return true;
            }

        });
}

const work = document.getElementById("wotd-random");

// If the html has the id this will run.
if (work) {
    // Two arrays of random workouts
    const workoutOne = [
        "Lat Pulldowns(4 sets, 8-10 reps)", 
        "100 Push Ups", 
        "Tricep Pulldowns(4 sets, 6-8 reps)", 
        "Planks(4 sets, 60 seconds)", 
        "Barbell Curls(4 sets, 6-8 reps)", 
        "Barbell Squats(4 sets, 6-8 reps)", 
        "Treadmill(30 mins)"
    ];
    const workoutTwo = [
        "Seated Cable Rows(4 sets, 8-10 reps)", 
        "Stairmaster(25 mins)", 
        "50 Pull Ups", 
        "Seated Leg Curls(4 sets, 10 reps)", 
        "Seated Leg Raises(4 sets, 10 reps)", 
        "Barbell Benchpress(4 sets, 10 reps)", 
        "Tricep Overhead Extensions(4 sets, 6-8 reps)"
    ];

    const button = document.getElementById("generate");
    const info = document.getElementById("wotdText");
    const strong = document.getElementById("wotdInfo")

    // When the button is clicked a random workout is chosen from the arrays.
    button.addEventListener("click", () => {
        const rand = Math.floor(Math.random() * workoutOne.length);
        info.textContent = workoutOne[rand];
        const again = Math.floor(Math.random() * workoutTwo.length);
        strong.textContent = workoutTwo[again];
    });
}