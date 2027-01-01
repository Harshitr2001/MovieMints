import fs from 'node:fs/promises';
import path from 'node:path';
import { config } from '../src/config.js';
import { Actor } from '../src/models/Actor.js';
import { Movie } from '../src/models/Movie.js';
import { OneTimeToken } from '../src/models/OneTimeToken.js';
import { Review } from '../src/models/Review.js';
import { User } from '../src/models/User.js';
import { savePoster, saveTrailer } from '../src/services/storage.js';
import { DEMO_PASSWORD, movies, people, users } from './data.js';

const asset = (...names) => ({
  path: path.join(import.meta.dirname, 'assets', ...names),
  extension: path.extname(names.at(-1)).slice(1),
});

const clearData = async () => {
  await Promise.all(
    [User, Actor, Movie, Review, OneTimeToken].map(model => model.deleteMany())
  );
  await fs.rm(config.storage.directory, { recursive: true, force: true });
};

const createUsers = async () => {
  const ids = {};
  for (const [key, user] of Object.entries(users)) {
    const { _id } = await User.create({
      isVerified: true,
      ...user,
      password: DEMO_PASSWORD,
    });
    ids[key] = _id;
  }
  return ids;
};

const createActors = async avatars => {
  const actors = await Actor.create(
    people.map(person => ({ ...person, avatar: avatars.get(person.name) }))
  );
  return Object.fromEntries(actors.map(({ name, _id }) => [name, _id]));
};

const createMovies = async (userIds, actorIds, posters) => {
  for (const { reviews = {}, ...movie } of movies) {
    const { _id } = await Movie.create({
      status: 'public',
      ...movie,
      director: actorIds[movie.director],
      writers: movie.writers.map(name => actorIds[name]),
      cast: movie.cast.map(([name, roleAs, leadActor]) => ({
        actor: actorIds[name],
        roleAs,
        leadActor,
      })),
      poster:
        posters.get(movie.title) ??
        (await savePoster(asset('posters', movie.poster))),
      trailer: await saveTrailer(asset('sample-trailer.mp4')),
    });
    await Review.create(
      Object.entries(reviews).map(([key, [rating, content]]) => ({
        owner: userIds[key],
        parentMovie: _id,
        rating,
        content,
      }))
    );
  }
};

/** Replaces everything in the connected database and the local uploads. */
export const fillDatabase = async ({ posters, avatars }) => {
  await clearData();
  await createMovies(await createUsers(), await createActors(avatars), posters);
};
