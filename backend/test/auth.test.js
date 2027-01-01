import './helpers.js';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadConfig } from '../src/config.js';
import { OneTimeToken } from '../src/models/OneTimeToken.js';
import { User } from '../src/models/User.js';
import {
  issueResetToken,
  issueVerificationCode,
} from '../src/services/oneTimeTokens.js';
import { api, createUser, PASSWORD, useTestDatabase } from './helpers.js';

useTestDatabase();

const verify = (auth, OTP) =>
  api.post('/api/user/verify-email').set('Authorization', auth).send({ OTP });

const resend = auth =>
  api
    .post('/api/user/resend-email-verification-token')
    .set('Authorization', auth);

const wrongCode = code => (code === '000000' ? '111111' : '000000');

test('signing up stores hashes and returns neither the password nor the code', async () => {
  const response = await api.post('/api/user/create').send({
    name: 'Asha',
    email: 'asha@moviemints.test',
    password: PASSWORD,
    role: 'admin',
    isVerified: true,
  });

  assert.equal(response.status, 201);
  assert.deepEqual(Object.keys(response.body).sort(), ['token', 'user']);
  assert.deepEqual(Object.keys(response.body.user).sort(), [
    'email',
    'id',
    'isVerified',
    'name',
    'role',
  ]);
  assert.equal(response.body.user.role, 'user');
  assert.equal(response.body.user.isVerified, false);

  const user = await User.findOne().select('+password');
  assert.notEqual(user.password, PASSWORD);
  const token = await OneTimeToken.findOne({ owner: user._id });
  assert.match(token.hash, /^[0-9a-f]{64}$/);
});

test('the right code verifies the account once', async () => {
  const { user, auth } = await createUser({ isVerified: false });
  const code = await issueVerificationCode(user._id);

  const response = await verify(auth, code);
  assert.equal(response.status, 200);
  assert.equal(response.body.user.isVerified, true);
  assert.equal((await verify(auth, code)).status, 409);
});

test('a code only works for its own account', async () => {
  const owner = await createUser({ isVerified: false });
  const other = await createUser({ isVerified: false });
  const code = await issueVerificationCode(owner.user._id);

  assert.equal((await verify(other.auth, code)).status, 400);
});

test('five wrong codes lock verification, and a new code does not unlock it', async () => {
  const { user, auth } = await createUser({ isVerified: false });
  const code = await issueVerificationCode(user._id);

  for (let attempt = 0; attempt < 5; attempt += 1) {
    assert.equal((await verify(auth, wrongCode(code))).status, 400);
  }

  assert.equal((await verify(auth, code)).status, 400);
  assert.equal((await resend(auth)).status, 429);
  assert.equal((await User.findById(user._id)).isVerified, false);
});

test('an expired code is refused and can be replaced', async () => {
  const { user, auth } = await createUser({ isVerified: false });
  const code = await issueVerificationCode(user._id);
  await OneTimeToken.updateOne({}, { expiresAt: new Date(Date.now() - 1000) });

  assert.equal((await verify(auth, code)).status, 400);
  assert.equal((await resend(auth)).status, 200);
});

test('a code cannot be sent again within a minute', async () => {
  const { user, auth } = await createUser({ isVerified: false });
  await issueVerificationCode(user._id);
  assert.equal((await resend(auth)).status, 429);

  await OneTimeToken.updateOne({}, { sentAt: new Date(Date.now() - 61_000) });
  assert.equal((await resend(auth)).status, 200);
});

test('a reset link changes the password once and ends earlier sessions', async () => {
  const { user, auth } = await createUser();
  const token = await issueResetToken(user._id);
  const reset = newPassword =>
    api.post('/api/user/reset-password').send({ token, newPassword });

  assert.equal((await reset(PASSWORD)).status, 400);
  assert.equal((await reset('battery-staple')).status, 200);
  assert.equal((await reset('something-else')).status, 400);

  const session = await api.get('/api/user/is-auth').set('Authorization', auth);
  assert.equal(session.status, 401);

  const signIn = password =>
    api.post('/api/user/sign-in').send({ email: user.email, password });
  assert.equal((await signIn(PASSWORD)).status, 401);
  assert.equal((await signIn('battery-staple')).status, 200);
});

test('an expired reset link is refused', async () => {
  const { user } = await createUser();
  const token = await issueResetToken(user._id);
  await OneTimeToken.updateOne({}, { expiresAt: new Date(Date.now() - 1000) });

  const response = await api
    .post('/api/user/reset-password')
    .send({ token, newPassword: 'battery-staple' });
  assert.equal(response.status, 400);
});

test('asking for a reset link does not reveal which emails have an account', async () => {
  const { user } = await createUser();
  const ask = email => api.post('/api/user/forget-password').send({ email });

  const known = await ask(user.email);
  const unknown = await ask('nobody@moviemints.test');
  const repeated = await ask(user.email);

  assert.equal(known.status, 200);
  assert.deepEqual(known.body, unknown.body);
  assert.deepEqual(known.body, repeated.body);
});

test('production refuses to start without email and Cloudinary keys', () => {
  assert.throws(
    () => loadConfig({ ...process.env, NODE_ENV: 'production' }),
    /Email is missing[^]*Cloudinary is missing/
  );
});
