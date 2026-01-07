// A place where data is persisted and accessed through a controlled interface
// js/storage.js

const STORAGE_KEYS = {
  USERS: "devtrack_users",
  CURRENT_USER: "devtrack_current_user"
};

export function getUsers() {
  try {
    const users = localStorage.getItem(STORAGE_KEYS.USERS);
    const result = users ? JSON.parse(users) : [];
    console.log("📖 getUsers() returned:", result);
    return result;
  } catch (e) {
    console.error("❌ Error reading users:", e);
    return [];
  }
}

export function saveUsers(users) {
  try {
    console.log("💾 Saving users:", users);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    console.log("✅ Users saved successfully");
  } catch (e) {
    console.error("❌ Error saving users:", e);
  }
}

export function getCurrentUser() {
  const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return user ? JSON.parse(user) : null;
}

export function setCurrentUser(session) {
  localStorage.setItem(
    STORAGE_KEYS.CURRENT_USER,
    JSON.stringify(session)
  );
}

export function clearCurrentUser() {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
}

const LEARNING_KEY = "devtrack_learning";

export function getLearningItems() {
  const items = localStorage.getItem(LEARNING_KEY);
  return items ? JSON.parse(items) : [];
}

export function saveLearningItems(items) {
  localStorage.setItem(LEARNING_KEY, JSON.stringify(items));
}

const TASKS_KEY = "devtrack_tasks";

export function getTasks() {
  try {
    const tasks = localStorage.getItem(TASKS_KEY);
    return tasks ? JSON.parse(tasks) : [];
  } catch (e) {
    console.error("Error parsing tasks:", e);
    return [];
  }
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  } catch (e) {
    console.error("Error saving tasks:", e);
  }
}
