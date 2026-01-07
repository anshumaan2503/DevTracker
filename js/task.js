function fakeApiDelay(result, delay = 600) {
  return new Promise(resolve => {
    setTimeout(() => resolve(result), delay);
  });
}

// js/tasks.js

import { getTasks, saveTasks } from "./storage.js";

function generateTaskId() {
  return "t_" + Date.now();
}

// Create task
export async function createTask(userId, taskData) {
  if (!taskData.title) {
    return fakeApiDelay({ success: false, message: "Task title required" });
  }

  const tasks = getTasks();

  const newTask = {
    id: generateTaskId(),
    userId,
    title: taskData.title,
    description: taskData.description || "",
    priority: taskData.priority || "medium",
    dueDate: taskData.dueDate || null,
    completed: false,
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);
  saveTasks(tasks);

  return fakeApiDelay({ success: true, task: newTask });
}


// Get tasks for a user
export async function getUserTasks(userId) {
  const tasks = getTasks().filter(t => t.userId === userId);
  return fakeApiDelay(tasks);
}


// Toggle completion
export async function toggleTask(taskId) {
  const tasks = getTasks();
  const task = tasks.find(t => t.id === taskId);

  if (!task) {
    return fakeApiDelay({ success: false });
  }

  task.completed = !task.completed;
  saveTasks(tasks);

  return fakeApiDelay({ success: true });
}


// Delete task
export async function deleteTask(taskId) {
  const tasks = getTasks().filter(t => t.id !== taskId);
  saveTasks(tasks);
  return fakeApiDelay({ success: true });
}


// Filter tasks
export function filterTasks(tasks, filter) {
  if (filter === "completed") {
    return tasks.filter(t => t.completed);
  }
  if (filter === "pending") {
    return tasks.filter(t => !t.completed);
  }
  return tasks;
}

// Sort tasks
export function sortTasks(tasks, type) {
  if (type === "date") {
    return [...tasks].sort(
      (a, b) => new Date(a.dueDate) - new Date(b.dueDate)
    );
  }

  if (type === "priority") {
    const order = { high: 1, medium: 2, low: 3 };
    return [...tasks].sort(
      (a, b) => order[a.priority] - order[b.priority]
    );
  }

  return tasks;
}
