document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  document.getElementById("emailError").textContent = "";
  document.getElementById("passwordError").textContent = "";
  document.getElementById("formMessage").textContent = "";
  
  let valid = true;

  if (!email || !email.includes("@")) {
    document.getElementById("emailError").textContent = "Enter a valid email.";
    valid = false;
  }

  if (!password) {
    document.getElementById("passwordError").textContent = "Password is required.";
    valid = false;
  }

  if (!valid) return;

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    const msg = document.getElementById("formMessage");
    msg.textContent = "Invalid email or password.";
    msg.style.color = "red";
    return;
  }

  localStorage.setItem("currentUser", email);
  document.getElementById("formMessage").textContent = "Login successful! Redirecting…";

  setTimeout(() => {
    window.location.href = "../html/start.html";
  }, 1500);
});
