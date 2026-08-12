const express = require('express');
const path = require('path');
const app = express();
const PORT = Number(process.env.PORT || 3100);
const VERSION = process.env.APP_VERSION || '1.0.0';
app.use(express.static(path.join(__dirname, 'public')));
app.get('/health', (req, res) => {
res.json({
      status: 'ok',
      version: VERSION,
      uptimeSeconds: Math.round(process.uptime()),
      timestamp: new Date().toISOString()
    });
  });
 app.get('/test-error', (req, res) => {
    console.error('Controlled course error', new Date().toISOString());
    res.status(500).json({
      status: 'controlled-error'
    });
  });
  const server = app.listen(PORT, '127.0.0.1', () => {
    console.log(`App ${VERSION} listening on ${PORT}`);
  });
  function shutdown(signal) {
    console.log(`${signal} received. Closing cleanly.`);
    server.close(() => process.exit(0));
  }
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
