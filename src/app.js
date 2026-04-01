const express = require('express');
const config = require('./config');
const taskRoutes = require('./routes/tasks');

const app = express();

// Middleware
app.use(express.json());

// Routes — each resource gets its own router (separation of concerns)
app.use('/tasks', taskRoutes);

// Health check — standard in enterprise apps so monitoring tools can verify the service is alive
app.get('/health', (req, res) => {
  res.json({ status: 'ok', env: config.env });
});

// Only start listening when this file is run directly (not when imported by tests)
if (require.main === module) {
  app.listen(config.port, () => {
    console.log(`Task API running on port ${config.port} [${config.env}]`);
  });
}

module.exports = app;
