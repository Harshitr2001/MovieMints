import { Router } from 'express';
import * as review from '../controllers/review.js';
import { identifyUser, requireAuth } from '../middleware/auth.js';
import { idParam, reviewChecks } from '../middleware/checks.js';
import { validate } from '../middleware/validate.js';

export const reviewRoutes = Router();

reviewRoutes.get(
  '/get-reviews-by-movie/:movieId',
  identifyUser,
  validate(idParam('movieId')),
  review.getReviewsByMovie
);

reviewRoutes.use(requireAuth);

reviewRoutes.post(
  '/add/:movieId',
  validate(idParam('movieId'), ...reviewChecks),
  review.addReview
);
reviewRoutes.patch(
  '/:reviewId',
  validate(idParam('reviewId'), ...reviewChecks),
  review.updateReview
);
reviewRoutes.delete(
  '/:reviewId',
  validate(idParam('reviewId')),
  review.removeReview
);
