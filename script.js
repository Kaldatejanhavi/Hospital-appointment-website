function login() {
    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;

    let storedUser = localStorage.getItem("username");
    let storedPass = localStorage.getItem("password");
    localStorage.setItem("username", "admin");
    localStorage.setItem("password", "1234");
    console.log("Entered:", user, pass);
    console.log("Stored:", storedUser, storedPass);

    if (!storedUser || !storedPass) {
        alert("⚠️ No user found. Please register first.");
        return;
    }

    if (user === storedUser && pass === storedPass) {
        alert("✅ Login Successful!");

        alert("Login Successful!");
setTimeout(() => {
    window.location.href = "dashboard.html";
}, 1000);
        window.location.replace("dashboard.html");

    } else {
        alert("❌ Invalid Username or Password");
    }
}