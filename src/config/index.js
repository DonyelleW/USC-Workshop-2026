require('dotenv').config();

// All config comes from environment variables — never hardcode values.
// This lets the same code run in dev, UAT, and production unchanged.
module.exports = {
  port: process.env.PORT || 3000,
  env: process.env.NODE_ENV || 'development',
};
