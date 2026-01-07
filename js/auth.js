// js/auth.js

import {
  getUsers,
  saveUsers,
  setCurrentUser,
  clearCurrentUser
} from "./storage.js";

function generateId() {
  return "u_" + Date.now();
}

export function signup({ name, email, password }) {
  if (!name || !email || !password) {
    return { success: false, message: "All fields are required" };
  }

  // Trim whitespace and convert email to lowercase
  email = email.trim().toLowerCase();
  password = password.trim();

  if (password.length < 6) {
    return { success: false, message: "Password must be at least 6 characters" };
  }

  const users = getUsers();

  const userExists = users.find(u => u.email === email);
  if (userExists) {
    return { success: false, message: "Email already registered" };
  }

  const newUser = {
    id: generateId(),
    name,
    email,
    password, // plain for now
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  saveUsers(users);
  console.log("✅ User created:", email);

  return { success: true };
}

export function login({ email, password }) {
  if (!email || !password) {
    return { success: false, message: "Email and password required" };
  }

  // Trim whitespace and convert email to lowercase
  email = email.trim().toLowerCase();
  password = password.trim();

  const users = getUsers();
  console.log("📝 Attempting login with:", email);
  console.log("🔍 Available users:", users.map(u => u.email));

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    console.log("❌ Login failed - no matching user");
    return { success: false, message: "Invalid credentials" };
  }

  console.log("✅ Login successful:", email);
  setCurrentUser({
    userId: user.id,
    loginTime: new Date().toISOString()
  });

  return { success: true };
}

export function logout() {
  clearCurrentUser();
}
