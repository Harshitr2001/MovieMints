import { Router } from 'express';
import * as movie from '../controllers/movie.js';
import { identifyUser, requireAdmin } from '../middleware/auth.js';
import {
  idParam,
  latestChecks,
  movieChecks,
  pageChecks,
  searchCheck,
  trailerChecks,
  typeChecks,
} from '../middleware/checks.js';
import { acceptImage, acceptVideo } from '../middleware/upload.js';
import { parseJsonFields, validate } from '../middleware/validate.js';

export const movieRoutes = Router();

const movieId = idParam('movieId');
const acceptMovieForm = [
  acceptImage('poster'),
  parseJsonFields('cast', 'genres', 'tags', 'writers'),
];

movieRoutes.get(
  '/latest-uploads',
  validate(...latestChecks),
  movie.getLatestUploads
);
movieRoutes.get('/image-credits', movie.getImageCredits);
movieRoutes.get('/top-rated', validate(...typeChecks), movie.getTopRatedMovies);
movieRoutes.get(
  '/search-public',
  validate(searchCheck('title')),
  movie.searchPublicMovies
);
movieRoutes.get(
  '/single/:movieId',
  identifyUser,
  validate(movieId),
  movie.getSingleMovie
);
movieRoutes.get(
  '/related/:movieId',
  identifyUser,
  validate(movieId),
  movie.getRelatedMovies
);

movieRoutes.use(requireAdmin);

movieRoutes.get('/movies', validate(...pageChecks), movie.getMovies);
movieRoutes.get('/search', validate(searchCheck('title')), movie.searchMovies);
movieRoutes.get(
  '/for-update/:movieId',
  validate(movieId),
  movie.getMovieForUpdate
);
movieRoutes.post('/upload-trailer', acceptVideo('video'), movie.uploadTrailer);
movieRoutes.post(
  '/create',
  acceptMovieForm,
  validate(...movieChecks, ...trailerChecks),
  movie.createMovie
);
movieRoutes.patch(
  '/update/:movieId',
  acceptMovieForm,
  validate(movieId, ...movieChecks),
  movie.updateMovie
);
movieRoutes.delete('/:movieId', validate(movieId), movie.removeMovie);
