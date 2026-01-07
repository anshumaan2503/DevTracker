// js/ui.js

export function renderTasks(taskListElement, tasks) {
  taskListElement.innerHTML = "";

  if (tasks.length === 0) {
    taskListElement.innerHTML = "<li>No tasks yet</li>";
    return;
  }

  tasks.forEach(task => {
    const li = document.createElement("li");

    li.innerHTML = `
      <strong>${task.title}</strong>
      [${task.priority}]
      ${task.completed ? "✅" : "❌"}
      <button data-action="toggle" data-id="${task.id}">Toggle</button>
      <button data-action="delete" data-id="${task.id}">Delete</button>
    `;

    taskListElement.appendChild(li);
  });
}
export function renderLearning(listEl, items) {
  listEl.innerHTML = "";

  if (items.length === 0) {
    listEl.innerHTML = "<li>No learning items yet</li>";
    return;
  }

  items.forEach(item => {
    const li = document.createElement("li");

    li.innerHTML = `
      <strong>${item.topic}</strong>
      (${item.minutesSpent} min)
      [${item.status}]
      <button data-action="complete" data-id="${item.id}">Complete</button>
      <button data-action="delete" data-id="${item.id}">Delete</button>
    `;

    listEl.appendChild(li);
  });
}
