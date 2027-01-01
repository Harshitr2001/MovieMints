import { Actor } from '../models/Actor.js';
import { Movie } from '../models/Movie.js';
import { Review } from '../models/Review.js';
import { findVisibleMovie } from '../services/movies.js';
import {
  findMostReviewed,
  getRating,
  withRatings,
} from '../services/ratings.js';
import {
  removeImage,
  removeVideo,
  savePoster,
  saveTrailer,
} from '../services/storage.js';
import { ApiError } from '../utils/ApiError.js';
import { containsText, findPage } from '../utils/query.js';
import { serializeMovie, serializeMovieSummary } from '../utils/serializers.js';
import { signTrailerToken, verifyTrailerToken } from '../utils/tokens.js';

const PEOPLE = 'director writers cast.actor';

const findMovie = async id => {
  const movie = await Movie.findById(id);
  if (!movie) throw new ApiError(404, 'Movie not found');
  return movie;
};

const assertPeopleExist = async ({ director, writers, cast }) => {
  const ids = new Set([...writers, ...cast.map(({ actor }) => actor)]);
  if (director) ids.add(director);

  const found = await Actor.countDocuments({ _id: { $in: [...ids] } });
  if (found !== ids.size) {
    throw new ApiError(400, 'A selected person no longer exists');
  }
};

export const uploadTrailer = async (req, res) => {
  if (!req.file) throw new ApiError(400, 'Please choose a video');
  const trailer = await saveTrailer(req.file);
  res
    .status(201)
    .json({ url: trailer.url, trailer: signTrailerToken(trailer) });
};

export const createMovie = async (req, res) => {
  const { trailer: trailerToken, ...fields } = req.valid;
  const trailer = verifyTrailerToken(trailerToken);
  if (!trailer) {
    throw new ApiError(400, 'Please upload the trailer again');
  }

  await assertPeopleExist(fields);

  const movie = new Movie({ ...fields, trailer });
  if (req.file) movie.poster = await savePoster(req.file);
  await movie.save();

  res.status(201).json({
    message: 'Movie added.',
    movie: serializeMovieSummary(movie),
  });
};

/** Replaces every field of the form. The trailer stays as it is. */
export const updateMovie = async (req, res) => {
  const { movieId, ...fields } = req.valid;
  const movie = await findMovie(movieId);
  await assertPeopleExist(fields);
  const previousPoster = movie.poster;

  movie.set({ director: undefined, ...fields });
  if (req.file) movie.poster = await savePoster(req.file);
  await movie.save();
  if (req.file) await removeImage(previousPoster);

  res.json({
    message: 'Movie updated.',
    movie: serializeMovieSummary(movie),
  });
};

export const removeMovie = async (req, res) => {
  const movie = await findMovie(req.valid.movieId);

  await movie.deleteOne();
  await Review.deleteMany({ parentMovie: movie._id });
  await removeImage(movie.poster);
  await removeVideo(movie.trailer);

  res.json({ message: 'Movie removed.' });
};

export const getMovies = async (req, res) => {
  const { items, total } = await findPage(Movie, req.valid);
  res.json({ movies: items.map(serializeMovieSummary), total });
};

export const getMovieForUpdate = async (req, res) => {
  const movie = await findMovie(req.valid.movieId);
  await movie.populate(PEOPLE);
  res.json({ movie: serializeMovie(movie) });
};

const findByTitle = (title, filter) =>
  Movie.find({ title: containsText(title), ...filter })
    .sort({ title: 1 })
    .limit(50);

export const searchMovies = async (req, res) => {
  const movies = await findByTitle(req.valid.title);
  res.json({ results: movies.map(serializeMovieSummary) });
};

export const searchPublicMovies = async (req, res) => {
  const movies = await findByTitle(req.valid.title, { status: 'public' });
  res.json({ results: await withRatings(movies) });
};

export const getLatestUploads = async (req, res) => {
  const movies = await Movie.find({ status: 'public' })
    .sort({ createdAt: -1, _id: -1 })
    .limit(req.valid.limit);
  res.json({ movies: movies.map(serializeMovieSummary) });
};

/** TMDB has to be credited while any of its pictures are shown. */
export const getImageCredits = async (req, res) => {
  const [movie, actor] = await Promise.all([
    Movie.exists({ 'poster.source': 'tmdb' }),
    Actor.exists({ 'avatar.source': 'tmdb' }),
  ]);
  res.json({ tmdb: Boolean(movie || actor) });
};

export const getSingleMovie = async (req, res) => {
  const movie = await findVisibleMovie(req.valid.movieId, req.user);

  const [reviews, ownReview] = await Promise.all([
    getRating(movie._id),
    req.user && Review.exists({ parentMovie: movie._id, owner: req.user._id }),
    movie.populate(PEOPLE),
  ]);

  res.json({
    movie: {
      ...serializeMovie(movie),
      reviews,
      hasReviewed: Boolean(ownReview),
    },
  });
};

export const getRelatedMovies = async (req, res) => {
  const movie = await findVisibleMovie(req.valid.movieId, req.user);
  const related = await Movie.find({
    _id: { $ne: movie._id },
    status: 'public',
    tags: { $in: movie.tags },
  }).limit(5);
  res.json({ movies: await withRatings(related) });
};

export const getTopRatedMovies = async (req, res) => {
  res.json({ movies: await findMostReviewed(req.valid.type) });
};
