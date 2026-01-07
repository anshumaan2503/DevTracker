// js/dashboard.js

import { getCurrentUser, getUsers } from "./storage.js";
import { logout } from "./auth.js";
import {
  createTask,
  getUserTasks,
  toggleTask,
  deleteTask,
  filterTasks,
  sortTasks
} from "./task.js";
import { renderTasks } from "./ui.js";
import {
  addLearningItem,
  getUserLearningItems,
  completeLearningItem,
  deleteLearningItem,
  calculateLearningStats
} from "./learning.js";

import { renderLearning } from "./ui.js";


// 🔐 Session check
const session = getCurrentUser();
if (!session) window.location.href = "index.html";

const users = getUsers();
const currentUser = users.find(u => u.id === session.userId);

if (!currentUser) {
  logout();
  window.location.href = "index.html";
}

const themeToggleBtn = document.getElementById("theme-toggle-btn");

// Load saved theme
const savedTheme = localStorage.getItem("devtrack_theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
}

// Toggle theme
themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("devtrack_theme", isDark ? "dark" : "light");
});


// 👤 Welcome
document.getElementById("welcome-text").innerText =
  `Welcome, ${currentUser.name}`;

// 🚪 Logout
document.getElementById("logout-btn").addEventListener("click", () => {
  logout();
  window.location.href = "index.html";
});

// 📌 Elements
const taskListEl = document.getElementById("task-list");
const taskMsgEl = document.getElementById("task-msg");
const filterEl = document.getElementById("task-filter");
const sortEl = document.getElementById("task-sort");
const addTaskBtn = document.getElementById("add-task-btn");

// 🔄 Load & render tasks
async function loadTasks() {
  taskListEl.innerHTML = "<li>Loading...</li>";

  let tasks = await getUserTasks(currentUser.id);

  tasks = filterTasks(tasks, filterEl.value);
  tasks = sortTasks(tasks, sortEl.value);

  renderTasks(taskListEl, tasks);
}

// ✅ Initial render
loadTasks();

// ➕ Add task (ASYNC – SINGLE HANDLER)
addTaskBtn.addEventListener("click", async () => {
  const title = document.getElementById("task-title").value;
  const priority = document.getElementById("task-priority").value;

  // ✅ UX validation (UI responsibility)
  if (!title.trim()) {
    taskMsgEl.innerText = "Task title cannot be empty";
    return;
  }

  taskMsgEl.innerText = "Adding task...";

  const result = await createTask(currentUser.id, { title, priority });

  if (!result.success) {
    taskMsgEl.innerText = result.message;
    return;
  }

  taskMsgEl.innerText = "";
  document.getElementById("task-title").value = "";
  loadTasks();
});


// 🖱️ Task actions (event delegation + async)
taskListEl.addEventListener("click", async e => {
  const action = e.target.dataset.action;
  const taskId = e.target.dataset.id;

  if (!action || !taskId) return;

  if (action === "toggle") {
    await toggleTask(taskId);
  }

  if (action === "delete") {
    await deleteTask(taskId);
  }

  loadTasks();
});

// 🔍 Filter & sort
filterEl.addEventListener("change", loadTasks);
sortEl.addEventListener("change", loadTasks);


const learningListEl = document.getElementById("learning-list");
const learningMsgEl = document.getElementById("learning-msg");
const learningStatsEl = document.getElementById("learning-stats");

async function loadLearning() {
  learningListEl.innerHTML = "<li>Loading...</li>";

  const items = await getUserLearningItems(currentUser.id);
  renderLearning(learningListEl, items);

  const stats = calculateLearningStats(items);
  learningStatsEl.innerText =
    `Total Hours: ${stats.totalHours} | Completed: ${stats.completedCount}`;
}

loadLearning();

// ➕ Add learning item
document
  .getElementById("add-learning-btn")
  .addEventListener("click", async () => {
    const topic = document.getElementById("learning-topic").value;
    const resource = document.getElementById("learning-resource").value;
    const minutesSpent = document.getElementById("learning-time").value;

    learningMsgEl.innerText = "Saving...";

    const result = await addLearningItem(currentUser.id, {
      topic,
      resource,
      minutesSpent
    });

    if (!result.success) {
      learningMsgEl.innerText = result.message;
      return;
    }

    learningMsgEl.innerText = "";
    document.getElementById("learning-topic").value = "";
    document.getElementById("learning-resource").value = "";
    document.getElementById("learning-time").value = "";

    loadLearning();
  });

// 🖱️ Learning actions
learningListEl.addEventListener("click", async e => {
  const action = e.target.dataset.action;
  const id = e.target.dataset.id;

  if (!action || !id) return;

  if (action === "complete") {
    await completeLearningItem(id);
  }

  if (action === "delete") {
    await deleteLearningItem(id);
  }

  loadLearning();
});
