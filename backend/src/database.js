import mongoose from 'mongoose';
import { config } from './config.js';

/** Waits for the indexes too, because "one review per user per movie" depends on one. */
export const connectDatabase = async () => {
  await mongoose.connect(config.databaseUrl, {
    serverSelectionTimeoutMS: 10_000,
  });
  await Promise.all(Object.values(mongoose.models).map(model => model.init()));
};

export const disconnectDatabase = () => mongoose.disconnect();
