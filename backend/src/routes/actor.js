import { Router } from 'express';
import * as actor from '../controllers/actor.js';
import { requireAdmin } from '../middleware/auth.js';
import {
  actorChecks,
  idParam,
  pageChecks,
  searchCheck,
} from '../middleware/checks.js';
import { acceptImage } from '../middleware/upload.js';
import { validate } from '../middleware/validate.js';

export const actorRoutes = Router();

actorRoutes.get('/single/:id', validate(idParam('id')), actor.getActor);

actorRoutes.use(requireAdmin);

actorRoutes.get('/actors', validate(...pageChecks), actor.getActors);
actorRoutes.get('/search', validate(searchCheck('name')), actor.searchActors);
actorRoutes.post(
  '/create',
  acceptImage('avatar'),
  validate(...actorChecks),
  actor.createActor
);
actorRoutes.post(
  '/update/:actorId',
  acceptImage('avatar'),
  validate(idParam('actorId'), ...actorChecks),
  actor.updateActor
);
actorRoutes.delete(
  '/:actorId',
  validate(idParam('actorId')),
  actor.removeActor
);
