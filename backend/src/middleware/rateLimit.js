import { rateLimit } from 'express-rate-limit';
import { config } from '../config.js';

/** Slows down guessing of passwords, codes and reset links, and email flooding. */
export const sensitiveLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: config.isProduction ? 20 : 200,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Too many attempts. Please try again in 15 minutes.' },
});
