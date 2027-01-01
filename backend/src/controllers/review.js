import { Movie } from '../models/Movie.js';
import { Review } from '../models/Review.js';
import { findVisibleMovie } from '../services/movies.js';
import { getRating } from '../services/ratings.js';
import { ApiError } from '../utils/ApiError.js';
import { serializeReview } from '../utils/serializers.js';

export const addReview = async (req, res) => {
  const { movieId, content, rating } = req.valid;
  const owner = req.user._id;

  if (!req.user.isVerified) {
    throw new ApiError(403, 'Please verify your email first');
  }
  if (!(await Movie.exists({ _id: movieId, status: 'public' }))) {
    throw new ApiError(404, 'Movie not found');
  }
  if (await Review.exists({ owner, parentMovie: movieId })) {
    throw new ApiError(409, 'You have already reviewed this movie');
  }

  const review = await Review.create({
    owner,
    parentMovie: movieId,
    content,
    rating,
  });

  res.status(201).json({
    message: 'Your review has been added.',
    reviews: await getRating(review.parentMovie),
  });
};

/** The owner is part of the query, so nobody can reach another member's review. */
const ownReview = req => ({ _id: req.valid.reviewId, owner: req.user._id });

export const updateReview = async (req, res) => {
  const { content, rating } = req.valid;
  const review = await Review.findOneAndUpdate(ownReview(req), {
    content,
    rating,
  });
  if (!review) throw new ApiError(404, 'Review not found');

  res.json({ message: 'Your review has been updated.' });
};

export const removeReview = async (req, res) => {
  const review = await Review.findOneAndDelete(ownReview(req));
  if (!review) throw new ApiError(404, 'Review not found');

  res.json({ message: 'Your review has been removed.' });
};

export const getReviewsByMovie = async (req, res) => {
  const movie = await findVisibleMovie(req.valid.movieId, req.user);
  const reviews = await Review.find({ parentMovie: movie._id })
    .sort({ _id: -1 })
    .populate('owner', 'name');

  res.json({
    movie: {
      id: movie.id,
      title: movie.title,
      reviews: reviews.map(serializeReview),
    },
  });
};
