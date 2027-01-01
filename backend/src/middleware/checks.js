import { body, param, query } from 'express-validator';
import { GENRES, MOVIE_STATUSES } from '../utils/constants.js';

// bcrypt ignores everything after 72 bytes.
const MAX_PASSWORD_BYTES = 72;

const text = (name, label, max) =>
  body(name)
    .isString()
    .withMessage(`${label} is missing`)
    .bail()
    .trim()
    .notEmpty()
    .withMessage(`${label} is missing`)
    .isLength({ max })
    .withMessage(`${label} can have at most ${max} characters`);

const list = (name, label, options) =>
  body(name).isArray(options).withMessage(`${label} is missing`);

const newPassword = name =>
  body(name)
    .isString()
    .withMessage('Password is missing')
    .bail()
    .trim()
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long')
    .isByteLength({ max: MAX_PASSWORD_BYTES })
    .withMessage('Password is too long');

const email = body('email')
  .isString()
  .withMessage('Email is not valid')
  .bail()
  .normalizeEmail()
  .isEmail()
  .withMessage('Email is not valid');

const resetToken = body('token')
  .isString()
  .withMessage('This link is not valid')
  .bail()
  .notEmpty()
  .withMessage('This link is not valid');

export const idParam = name =>
  param(name).isMongoId().withMessage('The address is not valid');

export const signUpChecks = [
  text('name', 'Name', 60),
  email,
  newPassword('password'),
];

export const signInChecks = [
  email,
  body('password')
    .isString()
    .withMessage('Password is missing')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Password is missing'),
];

export const emailChecks = [email];

export const codeChecks = [
  body('OTP')
    .isString()
    .bail()
    .matches(/^\d{6}$/)
    .withMessage('Please enter the 6 digit code'),
];

export const resetTokenChecks = [resetToken];
export const resetPasswordChecks = [resetToken, newPassword('newPassword')];

export const actorChecks = [
  text('name', 'Name', 100),
  text('about', 'About', 2000),
  text('gender', 'Gender', 20),
];

export const movieChecks = [
  text('title', 'Title', 150),
  text('storyLine', 'Story line', 5000),
  text('language', 'Language', 40),
  text('type', 'Type', 40),
  body('releaseDate').isISO8601().withMessage('Release date is missing'),
  body('status')
    .isIn(MOVIE_STATUSES)
    .withMessage('Status must be public or private'),
  list('genres', 'Genre', { min: 1 }),
  body('genres.*').isIn(GENRES).withMessage('That genre is not known'),
  list('tags', 'Tag', { min: 1, max: 20 }),
  body('tags.*').isString().trim().notEmpty().withMessage('A tag is empty'),
  list('cast', 'Cast', { min: 1 }),
  body('cast.*.actor').isMongoId().withMessage('A cast profile is not valid'),
  body('cast.*.roleAs')
    .isString()
    .trim()
    .notEmpty()
    .withMessage('Every cast member needs a role'),
  body('cast.*.leadActor')
    .isBoolean({ strict: true })
    .withMessage('Lead actor must be yes or no'),
  list('writers', 'Writers list'),
  body('writers.*').isMongoId().withMessage('A writer is not valid'),
  body('director')
    .optional({ values: 'falsy' })
    .isMongoId()
    .withMessage('The director is not valid'),
];

export const trailerChecks = [
  body('trailer').isString().withMessage('Trailer is missing'),
];

export const reviewChecks = [
  body('rating')
    .isInt({ min: 1, max: 10 })
    .withMessage('Rating must be a number from 1 to 10')
    .toInt(),
  body('content')
    .default('')
    .isString()
    .trim()
    .isLength({ max: 2000 })
    .withMessage('A review can have at most 2000 characters'),
];

export const pageChecks = [
  query('pageNo').default(0).isInt({ min: 0, max: 100_000 }).toInt(),
  query('limit').default(20).isInt({ min: 1, max: 50 }).toInt(),
];

export const searchCheck = name =>
  query(name)
    .isString()
    .withMessage('Please type something to search for')
    .bail()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Please type something to search for');

export const latestChecks = [
  query('limit').default(5).isInt({ min: 1, max: 20 }).toInt(),
];

export const typeChecks = [query('type').default('Film').isString()];
