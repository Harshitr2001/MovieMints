import mongoose from 'mongoose';
import { config } from '../src/config.js';
import { connectDatabase, disconnectDatabase } from '../src/database.js';
import { DEMO_PASSWORD, movies, users } from './data.js';
import { fillDatabase } from './fill.js';
import { loadPictures } from './tmdb.js';

const LOCAL_HOSTS = ['localhost', '127.0.0.1', '[::1]'];

const assertLocal = () => {
  const { hostname, pathname } = new URL(config.databaseUrl);
  const isLocalDatabase =
    LOCAL_HOSTS.includes(hostname) && pathname === '/moviemints';

  if (
    config.env !== 'development' ||
    config.storage.mode !== 'local' ||
    !isLocalDatabase
  ) {
    throw new Error(
      'The seed replaces all data. It only runs with NODE_ENV=development, local uploads and the local "moviemints" database.'
    );
  }
};

assertLocal();
const { summary, ...pictures } = await loadPictures(config.tmdbApiKey, movies);
await connectDatabase();
await fillDatabase(pictures);

console.log(summary);
console.log(`Seeded "${mongoose.connection.name}". Demo logins:`);
console.table(
  ['admin', 'member', 'unverified'].map(key => ({
    email: users[key].email,
    password: DEMO_PASSWORD,
  }))
);
await disconnectDatabase();
