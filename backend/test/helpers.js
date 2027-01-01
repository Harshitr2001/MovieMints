// Imported first by every test file, so these values are in place before config.js is read.
process.env.NODE_ENV = 'test';
process.env.MONGO_URI = 'mongodb://127.0.0.1:27017/moviemints_test';
process.env.JWT_SECRET = 'a-secret-that-is-only-used-in-automated-tests';
process.env.FRONTEND_URL = 'http://localhost:4162';

const fs = await import('node:fs/promises');
const path = await import('node:path');
const { after, before, beforeEach } = await import('node:test');
const { default: mongoose } = await import('mongoose');
const { default: supertest } = await import('supertest');
const { createApp } = await import('../src/app.js');
const { config } = await import('../src/config.js');
const { connectDatabase, disconnectDatabase } =
  await import('../src/database.js');
const { Actor } = await import('../src/models/Actor.js');
const { Movie } = await import('../src/models/Movie.js');
const { User } = await import('../src/models/User.js');
const { signSessionToken } = await import('../src/utils/tokens.js');

export const PASSWORD = 'correct-horse';
export const api = supertest(createApp());

export const assetPath = name =>
  path.join(import.meta.dirname, '../seed/assets', name);

export const useTestDatabase = () => {
  before(connectDatabase);
  beforeEach(() =>
    Promise.all(Object.values(mongoose.models).map(model => model.deleteMany()))
  );
  after(async () => {
    await mongoose.connection.dropDatabase();
    await disconnectDatabase();
    await fs.rm(config.storage.directory, { recursive: true, force: true });
  });
};

export const listUploads = () =>
  fs.readdir(config.storage.directory).catch(() => []);

let counter = 0;

export const createUser = async (fields = {}) => {
  counter += 1;
  const user = await User.create({
    name: `User ${counter}`,
    email: `user${counter}@moviemints.test`,
    password: PASSWORD,
    isVerified: true,
    ...fields,
  });
  return { user, auth: `Bearer ${signSessionToken(user)}` };
};

export const createAdmin = () => createUser({ role: 'admin' });

export const createActor = () =>
  Actor.create({ name: 'Test Actor', about: 'Acts in tests', gender: 'other' });

export const createMovie = async (fields = {}) => {
  const actor = await createActor();
  return Movie.create({
    title: 'Testing Express',
    storyLine: 'A developer writes one more test.',
    releaseDate: '2024-01-01',
    status: 'public',
    type: 'Film',
    language: 'Hindi',
    genres: ['Drama'],
    tags: ['tests'],
    director: actor._id,
    writers: [actor._id],
    cast: [{ actor: actor._id, roleAs: 'The developer', leadActor: true }],
    trailer: { url: '/uploads/none.mp4', public_id: 'none.mp4' },
    ...fields,
  });
};
