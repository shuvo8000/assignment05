document.addEventListener("DOMContentLoaded", function () {

  document.getElementById("login-btn").addEventListener("click", function () {

    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;

    if (username === "admin" && password === "admin123") {
      localStorage.setItem("isLoggedIn", "true");
      window.location.href = "main.html";
    } else {
      alert("Invalid credentials");
    }

  });

});