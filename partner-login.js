document.getElementById("partnerLoginForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const message = document.getElementById("loginMessage");

    // Backend authentication will be connected here.

    message.style.color = "red";
    message.textContent = "Authentication server is not configured yet.";

});