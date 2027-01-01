import { User } from '../models/User.js';
import {
  sendPasswordChangedEmail,
  sendPasswordResetLink,
  sendVerificationCode,
  sendWelcomeEmail,
} from '../services/mail.js';
import {
  consumeResetToken,
  consumeVerificationCode,
  findResetOwner,
  issueResetToken,
  issueVerificationCode,
} from '../services/oneTimeTokens.js';
import { ApiError } from '../utils/ApiError.js';
import { serializeUser } from '../utils/serializers.js';
import { signSessionToken } from '../utils/tokens.js';

const toSession = user => ({
  user: serializeUser(user),
  token: signSessionToken(user),
});

export const signUp = async (req, res) => {
  const { name, email, password } = req.valid;

  if (await User.exists({ email })) {
    throw new ApiError(409, 'This email is already in use');
  }

  const user = await User.create({ name, email, password });
  const code = await issueVerificationCode(user._id);
  await sendVerificationCode(user.email, code);

  res.status(201).json(toSession(user));
};

export const signIn = async (req, res) => {
  const { email, password } = req.valid;

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, 'The email or password is not correct');
  }

  res.json(toSession(user));
};

export const getSession = (req, res) => {
  res.json({ user: serializeUser(req.user) });
};

const assertNotVerified = user => {
  if (user.isVerified) {
    throw new ApiError(409, 'Your email is already verified');
  }
};

export const verifyEmail = async (req, res) => {
  const { user } = req;
  assertNotVerified(user);

  await consumeVerificationCode(user._id, req.valid.OTP);
  user.isVerified = true;
  await user.save();
  sendWelcomeEmail(user.email);

  res.json({
    user: serializeUser(user),
    message: 'Your email is verified.',
  });
};

export const resendVerificationCode = async (req, res) => {
  const { user } = req;
  assertNotVerified(user);

  const code = await issueVerificationCode(user._id);
  await sendVerificationCode(user.email, code);

  res.json({ message: 'A new code has been sent to your email.' });
};

const sendResetLink = async email => {
  const user = await User.findOne({ email });
  if (!user) return;
  const token = await issueResetToken(user._id);
  sendPasswordResetLink(user.email, token);
};

/** Gives the same answer whether or not the account exists, so it reveals no members. */
export const forgetPassword = async (req, res) => {
  await sendResetLink(req.valid.email).catch(error => {
    if (!(error instanceof ApiError)) throw error;
  });

  res.json({
    message: 'If that email has an account, a reset link is on its way.',
  });
};

export const checkResetToken = async (req, res) => {
  await findResetOwner(req.valid.token);
  res.json({ valid: true });
};

export const resetPassword = async (req, res) => {
  const { token, newPassword } = req.valid;

  const user = await User.findById(await findResetOwner(token)).select(
    '+password'
  );
  if (!user) throw new ApiError(404, 'This account no longer exists');
  if (await user.comparePassword(newPassword)) {
    throw new ApiError(
      400,
      'The new password must be different from the old one'
    );
  }

  await consumeResetToken(token);
  user.password = newPassword;
  user.tokenVersion += 1;
  await user.save();
  sendPasswordChangedEmail(user.email);

  res.json({ message: 'Your password was changed. You can sign in now.' });
};
