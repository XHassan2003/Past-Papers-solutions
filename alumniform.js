const validateForm = () => {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let address = document.getElementById("address").value;
    let dob = document.getElementById("dob").value;

    let gender = document.querySelector("input[name=gender]:checked");
    let hobbies = document.querySelectorAll("input[name=hobbies]:checked");

    if (name == "" || address == "" || email == "" || dob == "") {
        alert("Please fill in all required fields.");
        return false
    }
    if (gender == null) {
        alert("Please select your gender.");
        return false
    }

    if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        alert("Please enter a valid email address.");
        return false
    }

    let today = new Date();
    let birthDate = new Date(dob);

    let age = today.getFullYear() - birthDate.getFullYear();
    let monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    if (age < 22) {
        alert("You must be at least 22 years old to register.");
        return false
    }
    alert("Form submitted successfully!");
    return false;

};