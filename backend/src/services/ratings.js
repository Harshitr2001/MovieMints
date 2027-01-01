import { Movie } from '../models/Movie.js';
import { Review } from '../models/Review.js';
import { serializeMovieSummary } from '../utils/serializers.js';

const round = rating => Math.round(rating * 10) / 10;

const NO_REVIEWS = { ratingAvg: null, reviewCount: 0 };

const loadRatings = async movieIds => {
  const rows = await Review.aggregate([
    { $match: { parentMovie: { $in: movieIds } } },
    {
      $group: {
        _id: '$parentMovie',
        ratingAvg: { $avg: '$rating' },
        reviewCount: { $sum: 1 },
      },
    },
  ]);
  return new Map(
    rows.map(({ _id, ratingAvg, reviewCount }) => [
      _id.toString(),
      { ratingAvg: round(ratingAvg), reviewCount },
    ])
  );
};

export const getRating = async movieId =>
  (await loadRatings([movieId])).get(movieId.toString()) ?? NO_REVIEWS;

/** Turns movies into cards with their average rating, using one query for all of them. */
export const withRatings = async movies => {
  const ratings = await loadRatings(movies.map(movie => movie._id));
  return movies.map(movie => ({
    ...serializeMovieSummary(movie),
    reviews: ratings.get(movie._id.toString()) ?? NO_REVIEWS,
  }));
};

/** Public movies with the most reviews first. The average decides between equal counts. */
export const findMostReviewed = async (type, limit = 5) => {
  const movies = await Movie.aggregate([
    { $match: { status: 'public', ...(type && { type }) } },
    {
      $lookup: {
        from: Review.collection.name,
        localField: '_id',
        foreignField: 'parentMovie',
        as: 'reviews',
      },
    },
    {
      $set: {
        reviewCount: { $size: '$reviews' },
        ratingAvg: { $avg: '$reviews.rating' },
      },
    },
    { $sort: { reviewCount: -1, ratingAvg: -1, _id: -1 } },
    { $limit: limit },
    { $unset: 'reviews' },
  ]);
  return withRatings(movies);
};
