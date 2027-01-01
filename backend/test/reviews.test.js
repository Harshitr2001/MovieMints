import './helpers.js';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Review } from '../src/models/Review.js';
import { api, createMovie, createUser, useTestDatabase } from './helpers.js';

useTestDatabase();

const add = (movie, auth, review = { rating: 8, content: 'Good' }) =>
  api
    .post(`/api/review/add/${movie.id}`)
    .set('Authorization', auth)
    .send(review);

test('a member can review a movie only once, also with simultaneous requests', async () => {
  const movie = await createMovie();
  const { auth } = await createUser();

  const responses = await Promise.all([1, 2, 3].map(() => add(movie, auth)));
  const statuses = responses.map(({ status }) => status).sort();

  assert.deepEqual(statuses, [201, 409, 409]);
  assert.equal(await Review.countDocuments(), 1);
});

test('the average and count follow the reviews', async () => {
  const movie = await createMovie();
  const [first, second] = [await createUser(), await createUser()];
  await add(movie, first.auth, { rating: 9 });
  const response = await add(movie, second.auth, { rating: 6 });

  assert.deepEqual(response.body.reviews, { ratingAvg: 7.5, reviewCount: 2 });
});

test('only verified members can review, and only public movies', async () => {
  const movie = await createMovie();
  const hidden = await createMovie({ status: 'private' });
  const { auth } = await createUser();
  const unverified = await createUser({ isVerified: false });

  assert.equal((await add(movie, unverified.auth)).status, 403);
  assert.equal((await add(hidden, auth)).status, 404);
  assert.equal((await api.post(`/api/review/add/${movie.id}`)).status, 401);
});

test('ratings outside 1 to 10 are refused', async () => {
  const movie = await createMovie();
  const { auth } = await createUser();

  for (const rating of [0, 11, 'ten', undefined]) {
    assert.equal((await add(movie, auth, { rating })).status, 400);
  }
});

test('only the owner can change or delete a review', async () => {
  const movie = await createMovie();
  const owner = await createUser();
  const others = [await createUser(), await createUser({ role: 'admin' })];
  await add(movie, owner.auth);
  const review = await Review.findOne();
  const address = `/api/review/${review.id}`;
  const change = { rating: 1, content: 'Changed', owner: others[0].user.id };

  for (const { auth } of others) {
    const edit = api.patch(address).set('Authorization', auth).send(change);
    assert.equal((await edit).status, 404);
    const remove = api.delete(address).set('Authorization', auth);
    assert.equal((await remove).status, 404);
  }

  const edit = api.patch(address).set('Authorization', owner.auth).send(change);
  assert.equal((await edit).status, 200);
  const updated = await Review.findById(review.id);
  assert.equal(updated.rating, 1);
  assert.equal(updated.owner.toString(), owner.user.id);

  const remove = api.delete(address).set('Authorization', owner.auth);
  assert.equal((await remove).status, 200);
  assert.equal(await Review.countDocuments(), 0);
});
