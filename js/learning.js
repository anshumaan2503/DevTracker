// js/learning.js

import { getLearningItems, saveLearningItems } from "./storage.js";

function generateLearningId() {
  return "l_" + Date.now();
}

function fakeApiDelay(result, delay = 600) {
  return new Promise(resolve => {
    setTimeout(() => resolve(result), delay);
  });
}

// ➕ Add learning item
export async function addLearningItem(userId, data) {
  if (!data.topic || !data.minutesSpent) {
    return fakeApiDelay({
      success: false,
      message: "Topic and time are required"
    });
  }

  const items = getLearningItems();

  const newItem = {
    id: generateLearningId(),
    userId,
    topic: data.topic,
    resource: data.resource || "",
    minutesSpent: Number(data.minutesSpent),
    status: "learning",
    createdAt: new Date().toISOString()
  };

  items.push(newItem);
  saveLearningItems(items);

  return fakeApiDelay({ success: true, item: newItem });
}

// 📄 Get user learning items
export async function getUserLearningItems(userId) {
  const items = getLearningItems().filter(i => i.userId === userId);
  return fakeApiDelay(items);
}

// ✅ Mark completed
export async function completeLearningItem(itemId) {
  const items = getLearningItems();
  const item = items.find(i => i.id === itemId);

  if (!item) return fakeApiDelay({ success: false });

  item.status = "completed";
  saveLearningItems(items);

  return fakeApiDelay({ success: true });
}

// ❌ Delete
export async function deleteLearningItem(itemId) {
  const items = getLearningItems().filter(i => i.id !== itemId);
  saveLearningItems(items);
  return fakeApiDelay({ success: true });
}

// 📊 Stats
export function calculateLearningStats(items) {
  const totalMinutes = items.reduce(
    (sum, item) => sum + item.minutesSpent,
    0
  );

  const completedCount = items.filter(
    i => i.status === "completed"
  ).length;

  return {
    totalHours: (totalMinutes / 60).toFixed(1),
    completedCount
  };
}
