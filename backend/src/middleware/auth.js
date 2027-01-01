import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { verifySessionToken } from '../utils/tokens.js';

const findSessionUser = async req => {
  const [scheme, token] = (req.headers.authorization ?? '').split(' ');
  const session = scheme === 'Bearer' && token && verifySessionToken(token);
  const user = session && (await User.findById(session.userId));
  return user && user.tokenVersion === session.version ? user : null;
};

/** For public pages that show more to some visitors. Sets req.user when there is a valid session. */
export const identifyUser = async (req, res, next) => {
  req.user = await findSessionUser(req);
  next();
};

export const requireAuth = async (req, res, next) => {
  req.user = await findSessionUser(req);
  if (!req.user) throw new ApiError(401, 'Please sign in to continue');
  next();
};

const requireAdminRole = (req, res, next) => {
  if (req.user.role !== 'admin') {
    throw new ApiError(403, 'Only an admin can do this');
  }
  next();
};

export const requireAdmin = [requireAuth, requireAdminRole];
