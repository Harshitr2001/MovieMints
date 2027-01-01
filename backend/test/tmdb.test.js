import './helpers.js';
import assert from 'node:assert/strict';
import { setMaxListeners } from 'node:events';
import fs from 'node:fs/promises';
import { test } from 'node:test';
import { movies } from '../seed/data.js';
import { fillDatabase } from '../seed/fill.js';
import { loadPictures } from '../seed/tmdb.js';
import { config } from '../src/config.js';
import { Actor } from '../src/models/Actor.js';
import { Movie } from '../src/models/Movie.js';
import {
  api,
  assetPath,
  createActor,
  createAdmin,
  createMovie,
  useTestDatabase,
} from './helpers.js';

useTestDatabase();

const API_KEY = '0123456789abcdef0123456789abcdef';
const ACCESS_TOKEN = 'header.payload.signature';
const IMAGES = 'https://image.tmdb.org/t/p/';

const TITLES = {
  // Tamasha: one person with a photo, one without, one name shared by two people.
  'movie/339274': {
    backdrop_path: '/tamasha.jpg',
    poster_path: '/tamasha-portrait.jpg',
    credits: {
      cast: [
        { id: 1, name: 'RANBIR  Kapoor', profile_path: '/ranbir.jpg' },
        { id: 2, name: 'Deepika Padukone', profile_path: null },
        { id: 3, name: 'Javed Sheikh', profile_path: '/javed-1.jpg' },
        { id: 4, name: 'Javed Sheikh', profile_path: '/javed-2.jpg' },
        { id: 5, name: 'Someone Else', profile_path: '/else.jpg' },
      ],
      crew: [{ id: 6, name: 'Imtiaz Ali', profile_path: '/imtiaz.jpg' }],
    },
  },
  // Panchayat: series list their people in other fields.
  'tv/101352': {
    backdrop_path: '/panchayat.jpg',
    aggregate_credits: {
      cast: [{ id: 7, name: 'Neena Gupta', profile_path: '/neena.jpg' }],
      crew: [],
    },
    created_by: [
      { id: 8, name: 'Chandan Kumar', profile_path: '/chandan.jpg' },
    ],
  },
  // Gullak: only a portrait poster, which the wide layout would crop.
  'tv/90966': { backdrop_path: null, poster_path: '/gullak-portrait.jpg' },
};

const answer = path =>
  path === 'configuration'
    ? { images: { secure_base_url: IMAGES } }
    : (TITLES[path] ?? { backdrop_path: null });

const mockTmdb = (t, respond = path => Response.json(answer(path))) =>
  t.mock.method(globalThis, 'fetch', async (url, options) =>
    respond(url.pathname.replace('/3/', ''), options)
  );

const getCredits = async () =>
  (await api.get('/api/movie/image-credits')).body.tmdb;

test('with a key the seed uses TMDB pictures and keeps its own for the rest', async t => {
  mockTmdb(t);
  const { summary, ...pictures } = await loadPictures(API_KEY, movies);
  await fillDatabase(pictures);

  assert.match(summary, /^Pictures: TMDB, for 2 of 12 titles and 4 people\./);

  const tamasha = await Movie.findOne({ title: 'Tamasha' }).lean();
  assert.deepEqual(tamasha.poster, {
    source: 'tmdb',
    url: `${IMAGES}w1280/tamasha.jpg`,
    responsive: [`${IMAGES}w780/tamasha.jpg`],
  });
  for (const title of ['Gullak', 'Saiyaara']) {
    const { poster } = await Movie.findOne({ title });
    assert.match(poster.url, /^\/uploads\//, title);
    assert.equal(poster.source, undefined, title);
  }

  const getAvatar = async name =>
    (await Actor.findOne({ name })).avatar?.url?.replace(IMAGES, '');
  assert.equal(await getAvatar('Ranbir Kapoor'), 'h632/ranbir.jpg');
  assert.equal(await getAvatar('Imtiaz Ali'), 'h632/imtiaz.jpg');
  assert.equal(await getAvatar('Neena Gupta'), 'h632/neena.jpg');
  assert.equal(await getAvatar('Chandan Kumar'), 'h632/chandan.jpg');
  assert.equal(await getAvatar('Deepika Padukone'), undefined, 'no photo');
  assert.equal(await getAvatar('Javed Sheikh'), undefined, 'two people');
  assert.equal(await getAvatar('Piyush Mishra'), undefined, 'not listed');

  assert.equal(await getCredits(), true);
});

test('both kinds of TMDB key are sent the way TMDB expects', async t => {
  const { mock } = mockTmdb(t);

  await loadPictures(API_KEY, movies);
  for (const { arguments: args } of mock.calls) {
    assert.equal(args[0].searchParams.get('api_key'), API_KEY);
    assert.equal(args[1].headers.Authorization, undefined);
  }

  mock.resetCalls();
  await loadPictures(ACCESS_TOKEN, movies);
  for (const { arguments: args } of mock.calls) {
    assert.equal(args[0].searchParams.has('api_key'), false);
    assert.equal(args[1].headers.Authorization, `Bearer ${ACCESS_TOKEN}`);
  }
});

test('a dropped connection to TMDB is tried again', async t => {
  const dropped = new Set();
  const { mock } = mockTmdb(t, path => {
    if (!dropped.has(path)) {
      dropped.add(path);
      throw new TypeError('fetch failed');
    }
    return Response.json(answer(path));
  });
  const { summary } = await loadPictures(API_KEY, movies);

  assert.match(summary, /^Pictures: TMDB, for 2 of 12 titles/);
  assert.equal(mock.callCount(), (movies.length + 1) * 2);
});

test('without a key the seed uses the original artwork and calls nobody', async t => {
  const { mock } = mockTmdb(t);
  const { summary, ...pictures } = await loadPictures(undefined, movies);
  await fillDatabase(pictures);

  assert.equal(mock.callCount(), 0);
  assert.match(summary, /original artwork \(no TMDB_API_KEY set\)/);
  assert.equal(await Movie.countDocuments(), 12);
  assert.equal(await Movie.countDocuments({ 'poster.source': 'tmdb' }), 0);
  assert.equal(await Actor.countDocuments({ avatar: { $ne: null } }), 0);
  assert.equal(await getCredits(), false);
});

test('when TMDB fails the seed falls back in one line that hides the key', async t => {
  const failures = {
    'the key was refused': () => new Response('{}', { status: 401 }),
    'answered with 500': path =>
      path === 'tv/4165'
        ? new Response('', { status: 500 })
        : Response.json(answer(path)),
    'could not be reached': () => {
      throw new TypeError(`fetch failed for ?api_key=${API_KEY}`);
    },
    'unexpected answer': () => new Response('<html>'),
    'took too long': (path, { signal }) =>
      new Promise((resolve, reject) => {
        setMaxListeners(20, signal);
        // Keeps the process alive, as the time limit alone does not.
        const timer = setTimeout(resolve, 5000);
        signal.addEventListener('abort', () => {
          clearTimeout(timer);
          reject(signal.reason);
        });
      }),
  };

  for (const [reason, respond] of Object.entries(failures)) {
    const { mock } = mockTmdb(t, respond);
    const result = await loadPictures(API_KEY, movies, 100);
    mock.restore();

    assert.match(result.summary, /^Pictures: original artwork \(TMDB was not/);
    assert.ok(result.summary.includes(reason), result.summary);
    assert.ok(!result.summary.includes(API_KEY));
    assert.ok(!result.summary.includes('\n'));
    assert.equal(result.posters.size + result.avatars.size, 0);
  }
});

test('editing and deleting records with TMDB pictures leaves storage alone', async t => {
  const { auth } = await createAdmin();
  const poster = { source: 'tmdb', url: `${IMAGES}w1280/a.jpg` };
  const actor = await createActor();
  actor.avatar = { source: 'tmdb', url: `${IMAGES}h632/a.jpg` };
  await actor.save();
  const movie = await createMovie({ poster });
  const { mock } = t.mock.method(fs, 'rm');
  // Uploads also clean up their own temporary files, which live elsewhere.
  const listRemoved = () =>
    mock.calls
      .map(({ arguments: [file] }) => file)
      .filter(file => file.startsWith(config.storage.directory));

  const edited = await api
    .post(`/api/actor/update/${actor.id}`)
    .set('Authorization', auth)
    .field({ name: 'Edited', about: 'Still here', gender: 'other' })
    .attach('avatar', assetPath('posters/tamasha.jpg'));
  assert.equal(edited.status, 200);
  assert.match(edited.body.actor.avatar, /^\/uploads\//);
  assert.deepEqual(listRemoved(), [], 'replacing a TMDB photo');

  const editedMovie = await api
    .patch(`/api/movie/update/${movie.id}`)
    .set('Authorization', auth)
    .field({
      title: 'Edited',
      storyLine: 'A story',
      releaseDate: '2024-03-01',
      status: 'public',
      type: 'Film',
      language: 'Hindi',
      genres: '["Drama"]',
      tags: '["tests"]',
      writers: '[]',
      cast: JSON.stringify([
        { actor: actor.id, roleAs: 'Tara', leadActor: true },
      ]),
    });
  assert.equal(editedMovie.status, 200);
  assert.equal(editedMovie.body.movie.poster, poster.url);

  const deleted = await api
    .delete(`/api/movie/${movie.id}`)
    .set('Authorization', auth);
  assert.equal(deleted.status, 200);
  assert.equal(listRemoved().length, 1);
  assert.match(listRemoved()[0], /none\.mp4$/, 'only the trailer is removed');

  const tmdbActor = await Actor.create({
    name: 'From TMDB',
    about: 'Actor.',
    gender: 'other',
    avatar: { source: 'tmdb', url: `${IMAGES}h632/b.jpg` },
  });
  await api.delete(`/api/actor/${tmdbActor.id}`).set('Authorization', auth);
  assert.equal(await Actor.exists({ _id: tmdbActor.id }), null);
  assert.equal(listRemoved().length, 1);
});
