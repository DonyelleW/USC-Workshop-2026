const express = require('express');
const router = express.Router();
const taskService = require('../services/taskService');

// Routes only handle HTTP — they don't contain business logic.
// They call the service and translate the result into an HTTP response.

// GET /tasks — list all tasks
router.get('/', (req, res) => {
  res.json(taskService.getTasks());
});

// POST /tasks — create a new task
router.post('/', (req, res) => {
  const { title } = req.body;
  const task = taskService.addTask(title);

  if (!task) {
    return res.status(400).json({ error: 'Title is required' });
  }

  res.status(201).json(task);
});

// PATCH /tasks/:id/complete — mark a task done
router.patch('/:id/complete', (req, res) => {
  const task = taskService.completeTask(req.params.id);

  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  res.json(task);
});

module.exports = router;
