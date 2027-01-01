import nodemailer from 'nodemailer';
import { config } from '../config.js';
import { ApiError } from '../utils/ApiError.js';

const transporter =
  config.mail.mode === 'smtp'
    ? nodemailer.createTransport({
        service: 'gmail',
        auth: { user: config.mail.user, pass: config.mail.password },
      })
    : null;

const sendEmail = async message => {
  if (transporter) {
    await transporter.sendMail({
      from: { name: 'MovieMints', address: config.mail.user },
      ...message,
    });
  } else if (config.env === 'development') {
    console.log(
      `\n--- Email (not sent) ---\nTo: ${message.to}\nSubject: ${message.subject}\n\n${message.text}\n------------------------\n`
    );
  }
};

/** For emails the request does not depend on: a failure is logged and nobody waits for it. */
const sendInBackground = message => {
  sendEmail(message).catch(error =>
    console.error('Email could not be sent', error)
  );
};

export const sendVerificationCode = async (to, code) => {
  try {
    await sendEmail({
      to,
      subject: 'Verify your MovieMints email',
      text: `Your MovieMints verification code is ${code}\n\nIt works for one hour.`,
    });
  } catch (error) {
    console.error('Email could not be sent', error);
    throw new ApiError(502, 'We could not send the email. Please try again.');
  }
};

export const sendWelcomeEmail = to =>
  sendInBackground({
    to,
    subject: 'Welcome to MovieMints',
    text: 'Your email is verified. You can now rate and review movies on MovieMints.',
  });

export const sendPasswordResetLink = (to, token) =>
  sendInBackground({
    to,
    subject: 'Reset your MovieMints password',
    text: `Open this link to choose a new MovieMints password:\n\n${config.frontendUrl}/auth/reset-password?token=${token}\n\nIt works for one hour. If you did not ask for this, you can ignore this email.`,
  });

export const sendPasswordChangedEmail = to =>
  sendInBackground({
    to,
    subject: 'Your MovieMints password was changed',
    text: 'Your MovieMints password was changed. You can now sign in with the new one.',
  });
