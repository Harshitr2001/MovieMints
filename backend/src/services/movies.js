import { Movie } from '../models/Movie.js';
import { ApiError } from '../utils/ApiError.js';

/** Private movies exist only for admins. Everyone else gets the same answer as for a wrong address. */
export const findVisibleMovie = async (movieId, user) => {
  const movie = await Movie.findById(movieId);
  if (!movie || (movie.status !== 'public' && user?.role !== 'admin')) {
    throw new ApiError(404, 'Movie not found');
  }
  return movie;
};
