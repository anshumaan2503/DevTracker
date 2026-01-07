// js/app.js

import { signup, login } from "./auth.js";

document.getElementById("signup-btn").addEventListener("click", () => {
  const result = signup({
    name: document.getElementById("signup-name").value,
    email: document.getElementById("signup-email").value,
    password: document.getElementById("signup-password").value
  });

  document.getElementById("signup-msg").innerText =
    result.success ? "Signup successful" : result.message;
});

document.getElementById("login-btn").addEventListener("click", () => {
  const result = login({
    email: document.getElementById("login-email").value,
    password: document.getElementById("login-password").value
  });

  if (result.success) {
    window.location.href = "dashboard.html";
  } else {
    document.getElementById("login-msg").innerText = result.message;
  }
});
