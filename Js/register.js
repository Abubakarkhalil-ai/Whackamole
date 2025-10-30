document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const dob = document.getElementById("DOB").value;
  const password = document.getElementById("password").value;

  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("dobError").textContent = "";
  document.getElementById("passwordError").textContent = "";
  document.getElementById("formMessage").textContent = "";

  let valid = true;

  if (!name) {
    document.getElementById("nameError").textContent = "Name is required.";
    valid = false;
  }

  if (!email || !email.includes("@")) {
    document.getElementById("emailError").textContent = "Enter a valid email.";
    valid = false;
  }

  if (!dob) {
    document.getElementById("dobError").textContent = "Date of birth is required.";
    valid = false;
  }

  if (!password || password.length < 8) {
    document.getElementById("passwordError").textContent = "Password must be at least 8 characters.";
    valid = false;
  }

  if (!valid) return;

  const users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.some(user => user.email === email)) {
    document.getElementById("emailError").textContent = "Email already registered.";
    return;
  }

  users.push({ name, email, dob, password });
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", email);

  document.getElementById("formMessage").textContent = "Registration successful! Redirecting…";

  setTimeout(() => {
    window.location.href = "../html/login.html";
  }, 1500);
  
});
