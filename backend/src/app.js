import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { config } from './config.js';
import { handleError, handleNotFound } from './middleware/errors.js';
import { actorRoutes } from './routes/actor.js';
import { adminRoutes } from './routes/admin.js';
import { movieRoutes } from './routes/movie.js';
import { reviewRoutes } from './routes/review.js';
import { userRoutes } from './routes/user.js';

export const createApp = () => {
  const app = express();

  if (config.isProduction) app.set('trust proxy', 1);

  app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
  app.use(cors({ origin: config.frontendUrl }));
  app.use(express.json({ limit: '100kb' }));

  if (config.storage.mode === 'local') {
    app.use('/uploads', express.static(config.storage.directory));
  }

  app.use('/api/user', userRoutes);
  app.use('/api/actor', actorRoutes);
  app.use('/api/movie', movieRoutes);
  app.use('/api/review', reviewRoutes);
  app.use('/api/admin', adminRoutes);

  app.use(handleNotFound);
  app.use(handleError);

  return app;
};
