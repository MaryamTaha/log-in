//* login
//*html element
var logInInput = document.getElementById("logInInput");
var passLog = document.getElementById("passLog");
var messeage = document.getElementById("messeage");
var login = document.getElementById("logIn");

//*app variable
if (localStorage.getItem("users") !== null) {
  users = JSON.parse(localStorage.getItem("users"));
}
//*function
function logIn() {
  if (logInInput.value.trim() === "" || passLog.value.trim() === "") {
    messeage.classList.remove("d-none");
    return;
  }

  var user = users.find(function (u) {
    return u.email === logInInput.value && u.password === passLog.value;
  });

  if (user) {
    messeage.classList.add("d-none");

    // نحفظ اسم المستخدم
    localStorage.setItem("currentUserName", user.name);

    window.location.href = "welcome.html";
  } else {
    messeage.textContent = "Email or password is incorrect";
    messeage.classList.remove("d-none");
  }
}

login.addEventListener("click", logIn);
