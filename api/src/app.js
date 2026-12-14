const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

function createApp({ corsOrigins, isDbReady }) {
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: corsOrigins, methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'] }));
  app.use(express.json({ limit: '100kb' }));

  app.get('/health', (req, res) => {
    const up = isDbReady();
    res.status(up ? 200 : 503).json({ status: up ? 'ok' : 'degraded', db: up ? 'up' : 'down' });
  });

  app.use((req, res) => res.status(404).json({ error: 'Not found' }));
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    const status = err.status || 500;
    res.status(status).json({ error: status < 500 ? 'Bad request' : 'Internal server error' });
  });
  return app;
}

module.exports = { createApp };
