import './helpers.js';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Actor } from '../src/models/Actor.js';
import { Movie } from '../src/models/Movie.js';
import { Review } from '../src/models/Review.js';
import { removeImage } from '../src/services/storage.js';
import {
  api,
  assetPath,
  createActor,
  createAdmin,
  createMovie,
  createUser,
  listUploads,
  useTestDatabase,
} from './helpers.js';

useTestDatabase();

const ID = '0123456789abcdef01234567';
const ADMIN_ROUTES = [
  ['get', '/api/admin/app-info'],
  ['get', '/api/admin/most-rated'],
  ['get', '/api/actor/actors'],
  ['get', '/api/actor/search?name=a'],
  ['post', '/api/actor/create'],
  ['post', `/api/actor/update/${ID}`],
  ['delete', `/api/actor/${ID}`],
  ['get', '/api/movie/movies'],
  ['get', '/api/movie/search?title=a'],
  ['get', `/api/movie/for-update/${ID}`],
  ['post', '/api/movie/upload-trailer'],
  ['post', '/api/movie/create'],
  ['patch', `/api/movie/update/${ID}`],
  ['delete', `/api/movie/${ID}`],
];

const uploadTrailer = (auth, file) =>
  api
    .post('/api/movie/upload-trailer')
    .set('Authorization', auth)
    .attach('video', file, 'trailer.mp4');

const sendMovie = (request, auth, actorId, fields = {}) => {
  const form = {
    title: 'Paper Lantern Nagar',
    storyLine: 'A story',
    releaseDate: '2024-03-01',
    status: 'public',
    type: 'Film',
    language: 'Hindi',
    genres: JSON.stringify(['Drama']),
    tags: JSON.stringify(['festival']),
    writers: JSON.stringify([]),
    cast: JSON.stringify([{ actor: actorId, roleAs: 'Tara', leadActor: true }]),
    ...fields,
  };
  request.set('Authorization', auth);
  for (const [name, value] of Object.entries(form)) request.field(name, value);
  return request;
};

test('every admin route refuses visitors and ordinary members', async () => {
  const { auth } = await createUser();

  for (const [method, address] of ADMIN_ROUTES) {
    assert.equal((await api[method](address)).status, 401, address);
    const asMember = api[method](address).set('Authorization', auth);
    assert.equal((await asMember).status, 403, address);
  }
});

test('an admin adds a movie with an uploaded trailer and poster, then deletes it', async () => {
  const { auth } = await createAdmin();
  const actor = await createActor();

  const upload = await uploadTrailer(auth, assetPath('sample-trailer.mp4'));
  assert.equal(upload.status, 201);

  const created = await sendMovie(
    api.post('/api/movie/create'),
    auth,
    actor.id,
    { trailer: upload.body.trailer }
  ).attach('poster', assetPath('posters/monsoon-junction.jpg'));
  assert.equal(created.status, 201);
  assert.equal((await listUploads()).length, 2);

  const movie = await Movie.findOne();
  assert.equal(movie.trailer.url, upload.body.url);
  assert.equal(movie.releaseDate.toISOString().slice(0, 10), '2024-03-01');
  const { user } = await createUser();
  await Review.create({ owner: user._id, parentMovie: movie._id, rating: 5 });

  const removed = await api
    .delete(`/api/movie/${movie.id}`)
    .set('Authorization', auth);
  assert.equal(removed.status, 200);
  assert.equal(await Review.countDocuments(), 0);
  assert.deepEqual(await listUploads(), []);
});

test('a movie cannot point to a trailer this API did not store', async () => {
  const { auth } = await createAdmin();
  const actor = await createActor();
  const response = await sendMovie(
    api.post('/api/movie/create'),
    auth,
    actor.id,
    { trailer: JSON.stringify({ url: 'https://x.test/a', public_id: '../a' }) }
  );
  assert.equal(response.status, 400);
});

test('files are checked by their content, not by their name', async () => {
  const { auth } = await createAdmin();
  const page = Buffer.from('<script>alert(1)</script>');

  assert.equal((await uploadTrailer(auth, page)).status, 400);
  const avatar = await api
    .post('/api/actor/create')
    .set('Authorization', auth)
    .field({ name: 'A', about: 'B', gender: 'other' })
    .attach('avatar', page, {
      filename: 'a.png',
      contentType: 'image/png',
    });
  assert.equal(avatar.status, 400);
  assert.deepEqual(await listUploads(), []);
});

test('an image over 5 MB is refused', async () => {
  const { auth } = await createAdmin();
  const response = await api
    .post('/api/actor/create')
    .set('Authorization', auth)
    .attach('avatar', Buffer.alloc(5 * 1024 * 1024 + 1), 'a.png');
  assert.equal(response.status, 413);
});

test('updating a movie can clear its director and add a first poster', async () => {
  const { auth } = await createAdmin();
  const movie = await createMovie();
  const response = await sendMovie(
    api.patch(`/api/movie/update/${movie.id}`),
    auth,
    movie.director.toString()
  ).attach('poster', assetPath('posters/monsoon-junction.jpg'));

  assert.equal(response.status, 200);
  const updated = await Movie.findById(movie.id);
  assert.equal(updated.director, undefined);
  assert.deepEqual(updated.writers, []);
  assert.equal(updated.trailer.url, movie.trailer.url);
  assert.match(updated.poster.url, /^\/uploads\//);
  await removeImage(updated.poster);
});

test('an actor used in a movie cannot be deleted', async () => {
  const { auth } = await createAdmin();
  const movie = await createMovie();
  const unused = await createActor();
  const remove = id =>
    api.delete(`/api/actor/${id}`).set('Authorization', auth);

  assert.equal((await remove(movie.director)).status, 409);
  assert.equal((await remove(unused.id)).status, 200);
  assert.equal(await Actor.countDocuments(), 1);
});

test('private movies are visible to admins only', async () => {
  const movie = await createMovie({ status: 'private' });
  const shown = await createMovie({ title: 'Testing again' });
  const member = await createUser();
  const admin = await createAdmin();
  const addresses = [
    `/api/movie/single/${movie.id}`,
    `/api/movie/related/${movie.id}`,
    `/api/review/get-reviews-by-movie/${movie.id}`,
  ];

  for (const address of addresses) {
    const open = auth => api.get(address).set('Authorization', auth);
    assert.equal((await open('')).status, 404, address);
    assert.equal((await open(member.auth)).status, 404, address);
    assert.equal((await open(admin.auth)).status, 200, address);
  }

  const related = await api.get(`/api/movie/related/${shown.id}`);
  assert.deepEqual(related.body.movies, []);
  const search = await api.get('/api/movie/search-public?title=testing');
  assert.equal(search.body.results.length, 1);
});

test('search treats symbols as plain text', async () => {
  await createMovie({ title: 'What (Exactly)?' });
  const search = title => api.get('/api/movie/search-public').query({ title });

  assert.equal((await search('(exactly)?')).body.results.length, 1);
  assert.equal((await search('.*')).body.results.length, 0);
  assert.equal((await search('')).status, 400);
});
