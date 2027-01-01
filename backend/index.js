import { createApp } from './src/app.js';
import { config } from './src/config.js';
import { connectDatabase, disconnectDatabase } from './src/database.js';

await connectDatabase();

const server = createApp().listen(config.port, error => {
  if (error) throw error;
  console.log(
    `MovieMints API listening on port ${config.port} (${config.env})`
  );
  console.log(`Uploads: ${config.storage.mode}, email: ${config.mail.mode}`);
});

const shutdown = async () => {
  await new Promise(resolve => {
    server.close(resolve);
    server.closeIdleConnections();
  });
  await disconnectDatabase();
};

process.once('SIGINT', shutdown);
process.once('SIGTERM', shutdown);
