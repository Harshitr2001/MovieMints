import { Movie } from '../models/Movie.js';
import { Review } from '../models/Review.js';
import { User } from '../models/User.js';
import { findMostReviewed } from '../services/ratings.js';

export const getAppInfo = async (req, res) => {
  const [movieCount, reviewCount, userCount] = await Promise.all([
    Movie.countDocuments(),
    Review.countDocuments(),
    User.countDocuments(),
  ]);
  res.json({ appInfo: { movieCount, reviewCount, userCount } });
};

export const getMostRated = async (req, res) => {
  res.json({ movies: await findMostReviewed() });
};
