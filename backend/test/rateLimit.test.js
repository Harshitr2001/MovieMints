import './helpers.js';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { api, useTestDatabase } from './helpers.js';

useTestDatabase();

test('guessing reset links is stopped after too many attempts', async () => {
  const guess = () =>
    api.post('/api/user/verify-pass-reset-token').send({ token: 'guess' });

  assert.equal((await guess()).status, 400);
  for (let attempt = 1; attempt < 200; attempt += 1) await guess();
  assert.equal((await guess()).status, 429);
});
