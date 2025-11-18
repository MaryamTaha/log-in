// * sign up 
var nameInput = document.getElementById("nameInput");
var emailInput = document.getElementById("emailInput");
var passwordInput = document.getElementById("passwordInput");
var signUpBtn = document.getElementById("signUpBtn");
var reqMesg = document.getElementById("reqMesg");

//*app variable
var users;

if (localStorage.getItem("users") !== null) {
    users = JSON.parse(localStorage.getItem("users"));
} else {
    users = [];
}


//*function 
function signUp(){
 if (nameInput.value.trim() === "" || emailInput.value.trim() === "" || passwordInput.value.trim() === "") {
    reqMesg.classList.remove("d-none");
    return;
}

reqMesg.classList.add("d-none");

    var user = {
        name: nameInput.value,
        email: emailInput.value,
        password: passwordInput.value,
    }
    users.push(user);
    localStorage.setItem("users" , JSON.stringify(users));
    window.location.href = "login.html";
}

//* events

signUpBtn.addEventListener("click" , signUp);


