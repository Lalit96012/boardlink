const { loadConfig } = require('./config');
const { createApp } = require('./app');
const { connectDb, isDbReady, disconnectDb } = require('./db');

async function main() {
  const config = loadConfig();
  await connectDb(config.MONGODB_URI);
  const app = createApp({ corsOrigins: config.CORS_ORIGINS, isDbReady });
  const server = app.listen(config.API_PORT, () => console.log(`API on :${config.API_PORT}`));
  const stop = () => server.close(() => disconnectDb().then(() => process.exit(0)));
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
