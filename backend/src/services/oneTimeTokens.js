import crypto from 'node:crypto';
import { config } from '../config.js';
import { OneTimeToken } from '../models/OneTimeToken.js';
import { ApiError } from '../utils/ApiError.js';

const LIFETIME = 60 * 60 * 1000;
const RESEND_WAIT = 60 * 1000;
const MAX_FAILED_ATTEMPTS = 5;

// Keyed with the server secret, because a six digit code is easy to guess from a plain hash.
const hash = value =>
  crypto.createHmac('sha256', config.jwtSecret).update(value).digest('hex');

const isLocked = token => token.failedAttempts >= MAX_FAILED_ATTEMPTS;

/** Stores a hash of the value and replaces the earlier one. Returns the value to email. */
const issue = async (owner, purpose, value) => {
  const now = Date.now();
  const current = await OneTimeToken.findOne({ owner, purpose });

  if (current?.expiresAt > now) {
    // Wrong guesses are kept when a new code is sent, so resending does not buy more guesses.
    if (isLocked(current)) {
      throw new ApiError(429, 'Too many wrong codes. Please try in an hour.');
    }
    if (now - current.sentAt < RESEND_WAIT) {
      throw new ApiError(429, 'Please wait a minute before asking again.');
    }
  } else {
    await current?.deleteOne();
  }

  await OneTimeToken.updateOne(
    { owner, purpose },
    { hash: hash(value), sentAt: now, expiresAt: now + LIFETIME },
    { upsert: true }
  );
  return value;
};

export const issueVerificationCode = owner =>
  issue(
    owner,
    'verify-email',
    crypto.randomInt(1_000_000).toString().padStart(6, '0')
  );

export const issueResetToken = owner =>
  issue(owner, 'reset-password', crypto.randomBytes(32).toString('hex'));

/** Uses up the code. Five wrong guesses lock the account's verification for an hour. */
export const consumeVerificationCode = async (owner, code) => {
  const live = {
    owner,
    purpose: 'verify-email',
    expiresAt: { $gt: new Date() },
    failedAttempts: { $lt: MAX_FAILED_ATTEMPTS },
  };

  if (await OneTimeToken.findOneAndDelete({ ...live, hash: hash(code) })) {
    return;
  }

  const counted = await OneTimeToken.findOneAndUpdate(live, {
    $inc: { failedAttempts: 1 },
  });
  if (counted) throw new ApiError(400, 'That code is not correct');
  throw new ApiError(
    400,
    'This code has expired or was tried too often. Please ask for a new one.'
  );
};

/**
 * Reset tokens are found by their own hash. Guesses are limited per address by the rate limiter,
 * not per account, so a stranger cannot block someone else's password reset.
 */
const liveReset = token => ({
  purpose: 'reset-password',
  hash: hash(token),
  expiresAt: { $gt: new Date() },
});

const invalidLink = () =>
  new ApiError(
    400,
    'This link is not valid any more. Please ask for a new one.'
  );

export const findResetOwner = async token => {
  const found = await OneTimeToken.findOne(liveReset(token));
  if (!found) throw invalidLink();
  return found.owner;
};

/** Deletes the token as it is read, so a link can change the password only once. */
export const consumeResetToken = async token => {
  const found = await OneTimeToken.findOneAndDelete(liveReset(token));
  if (!found) throw invalidLink();
  return found.owner;
};
