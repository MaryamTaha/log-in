var userName = localStorage.getItem("currentUserName");
var nameElement = document.getElementById("userName");
var logoutBtn = document.getElementById("logoutBtn");

if (userName) {
    nameElement.textContent = " Welcome  " + userName;
}

logoutBtn.addEventListener("click" , function(){
    localStorage.removeItem("currentUserName")
    window.location.href = "login.html"
}
)