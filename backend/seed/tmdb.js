const API = 'https://api.themoviedb.org/3/';
const TIME_LIMIT = 20_000;
const MAX_ATTEMPTS = 6;

/** Its message is written here, so it can be printed without showing the key. */
class TmdbError extends Error {}

/** TMDB issues a short API key and a longer read access token. Both work here. */
const authorize = (url, key) => {
  if (/^[0-9a-f]{32}$/i.test(key)) {
    url.searchParams.set('api_key', key);
    return {};
  }
  return { Authorization: `Bearer ${key}` };
};

/** Some networks drop a share of the connections to TMDB, so a dropped one is tried again. */
const fetchWithRetry = async (url, options) => {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await fetch(url, options);
    } catch (error) {
      if (attempt === MAX_ATTEMPTS || options.signal.aborted) throw error;
    }
  }
};

const createClient = (key, timeLimit) => {
  const signal = AbortSignal.timeout(timeLimit);

  return async (path, params = {}) => {
    const url = new URL(path, API);
    url.search = new URLSearchParams(params);
    const headers = { Accept: 'application/json', ...authorize(url, key) };
    const response = await fetchWithRetry(url, { headers, signal });
    if (response.status === 401) throw new TmdbError('the key was refused');
    if (!response.ok) {
      throw new TmdbError(`${path} answered with ${response.status}`);
    }
    return response.json();
  };
};

const normalize = name =>
  name
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

const listCredits = ({ credits, aggregate_credits, created_by = [] }) => {
  const { cast = [], crew = [] } = credits ?? aggregate_credits ?? {};
  return [...cast, ...crew, ...created_by];
};

/** Two different people with the same name are not guessed between. */
const findPhoto = (details, name) => {
  const matches = listCredits(details).filter(person =>
    [person.name, person.original_name]
      .filter(Boolean)
      .some(other => normalize(other) === normalize(name))
  );
  if (new Set(matches.map(({ id }) => id)).size !== 1) return undefined;
  return matches.find(person => person.profile_path)?.profile_path;
};

const fetchPictures = async (key, movies, timeLimit) => {
  const get = createClient(key, timeLimit);
  const [{ images }, ...titles] = await Promise.all([
    get('configuration'),
    ...movies.map(({ tmdb }) =>
      get(tmdb, {
        append_to_response: tmdb.startsWith('tv/')
          ? 'aggregate_credits'
          : 'credits',
      })
    ),
  ]);
  const toUrl = (size, path) => `${images.secure_base_url}${size}${path}`;
  const posters = new Map();
  const avatars = new Map();

  movies.forEach(({ title, director, writers, cast }, index) => {
    const details = titles[index];
    // Every movie picture in the app is 16:9, like a backdrop. A portrait poster would lose its
    // top and bottom there.
    if (details.backdrop_path) {
      posters.set(title, {
        source: 'tmdb',
        url: toUrl('w1280', details.backdrop_path),
        responsive: [toUrl('w780', details.backdrop_path)],
      });
    }
    for (const name of [director, ...writers, ...cast.map(([name]) => name)]) {
      const photo = findPhoto(details, name);
      if (photo && !avatars.has(name)) {
        avatars.set(name, { source: 'tmdb', url: toUrl('h632', photo) });
      }
    }
  });

  return { posters, avatars };
};

const describeFailure = error => {
  if (error instanceof TmdbError) return error.message;
  if (error.name === 'TimeoutError') return 'it took too long to answer';
  // Other messages are not printed, as they can contain the request and its key.
  return 'it could not be reached or sent an unexpected answer';
};

/** Always resolves. Without a key or a full answer, there are no pictures to use. */
export const loadPictures = async (key, movies, timeLimit = TIME_LIMIT) => {
  const none = { posters: new Map(), avatars: new Map() };
  if (!key) {
    return {
      ...none,
      summary: 'Pictures: original artwork (no TMDB_API_KEY set).',
    };
  }

  try {
    const pictures = await fetchPictures(key, movies, timeLimit);
    return {
      ...pictures,
      summary: `Pictures: TMDB, for ${pictures.posters.size} of ${movies.length} titles and ${pictures.avatars.size} people. The rest use original artwork and initials.`,
    };
  } catch (error) {
    return {
      ...none,
      summary: `Pictures: original artwork (TMDB was not used: ${describeFailure(error)}).`,
    };
  }
};
