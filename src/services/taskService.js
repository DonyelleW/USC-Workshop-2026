// =============================================================
//  TaskService — Business Logic Layer
//  This module knows nothing about HTTP. It just manages tasks.
//  That separation is what makes it easy to test and easy to swap
//  the data layer later (e.g. swap the array for a real database).
// =============================================================

// In-memory store — good enough for a workshop; swap for a DB later
const tasks = [];

// --- STEP 1 ---
// addTask(title)
//   • Return null if title is missing or blank
//   • Otherwise create a task object and return it
//
// A task should look like:
//   { id: <unique string>, title: <string>, done: false, createdAt: <ISO date string> }
//
// Hint: crypto.randomUUID() gives you a unique id (built into Node 14.17+)

const { randomUUID } = require('crypto');

function addTask(title) {
  // TODO: return null if title is falsy or whitespace-only

  // TODO: build the task object

  // TODO: push it into tasks and return it
}

// --- STEP 2 ---
// getTasks()
//   • Return the full list of tasks

function getTasks() {
  // TODO
}

// --- STEP 3 ---
// completeTask(id)
//   • Find the task with the matching id
//   • Set its done property to true
//   • Return the updated task
//   • Return null if no task with that id exists

function completeTask(id) {
  // TODO
}

module.exports = { addTask, getTasks, completeTask };
