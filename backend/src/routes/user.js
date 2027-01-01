import { Router } from 'express';
import * as user from '../controllers/user.js';
import { requireAuth } from '../middleware/auth.js';
import {
  codeChecks,
  emailChecks,
  resetPasswordChecks,
  resetTokenChecks,
  signInChecks,
  signUpChecks,
} from '../middleware/checks.js';
import { sensitiveLimit } from '../middleware/rateLimit.js';
import { validate } from '../middleware/validate.js';

export const userRoutes = Router();

userRoutes.get('/is-auth', requireAuth, user.getSession);

userRoutes.use(sensitiveLimit);

userRoutes.post('/create', validate(...signUpChecks), user.signUp);
userRoutes.post('/sign-in', validate(...signInChecks), user.signIn);
userRoutes.post(
  '/verify-email',
  requireAuth,
  validate(...codeChecks),
  user.verifyEmail
);
userRoutes.post(
  '/resend-email-verification-token',
  requireAuth,
  user.resendVerificationCode
);
userRoutes.post(
  '/forget-password',
  validate(...emailChecks),
  user.forgetPassword
);
userRoutes.post(
  '/verify-pass-reset-token',
  validate(...resetTokenChecks),
  user.checkResetToken
);
userRoutes.post(
  '/reset-password',
  validate(...resetPasswordChecks),
  user.resetPassword
);
