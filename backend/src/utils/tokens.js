import jwt from 'jsonwebtoken';
import { config } from '../config.js';

const SESSION = { audience: 'session', expiresIn: '7d' };
const TRAILER = { audience: 'trailer', expiresIn: '1d' };

const sign = (payload, options) =>
  jwt.sign(payload, config.jwtSecret, { algorithm: 'HS256', ...options });

const verify = (token, { audience }) => {
  try {
    return jwt.verify(token, config.jwtSecret, {
      algorithms: ['HS256'],
      audience,
    });
  } catch {
    return null;
  }
};

export const signSessionToken = user =>
  sign({ userId: user.id, version: user.tokenVersion }, SESSION);

export const verifySessionToken = token => verify(token, SESSION);

/** Lets "create movie" trust that a trailer really came from our own upload endpoint. */
export const signTrailerToken = ({ url, public_id }) =>
  sign({ url, public_id }, TRAILER);

export const verifyTrailerToken = token => {
  const trailer = verify(token, TRAILER);
  return trailer && { url: trailer.url, public_id: trailer.public_id };
};
