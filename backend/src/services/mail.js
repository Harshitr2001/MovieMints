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
    await transporter.sendMail({ from: config.mail.user, ...message });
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
      subject: 'Email Verification',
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
    subject: 'Welcome Email',
    text: 'Your email is verified. You can now rate and review movies.',
  });

export const sendPasswordResetLink = (to, token) =>
  sendInBackground({
    to,
    subject: 'Reset Password Link',
    text: `Open this link to choose a new password:\n\n${config.frontendUrl}/auth/reset-password?token=${token}\n\nIt works for one hour. If you did not ask for this, you can ignore this email.`,
  });

export const sendPasswordChangedEmail = to =>
  sendInBackground({
    to,
    subject: 'Password Reset Successfully',
    text: 'Your password was changed. You can now sign in with the new one.',
  });
