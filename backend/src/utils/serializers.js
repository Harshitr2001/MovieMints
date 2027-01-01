export const serializeUser = user => ({
  id: user.id,
  name: user.name,
  email: user.email,
  isVerified: user.isVerified,
  role: user.role,
});

export const serializeActor = ({ _id, name, about, gender, avatar }) => ({
  id: _id,
  name,
  about,
  gender,
  avatar: avatar?.url,
});

const serializeCast = cast =>
  cast
    .filter(({ actor }) => actor)
    .map(({ _id, actor, roleAs, leadActor }) => ({
      id: _id,
      profile: serializeActor(actor),
      roleAs,
      leadActor,
    }));

export const serializeMovieSummary = movie => ({
  id: movie._id,
  title: movie.title,
  poster: movie.poster?.url,
  responsivePosters: movie.poster?.responsive ?? [],
  genres: movie.genres,
  status: movie.status,
});

/** Expects director, writers and cast.actor to be populated. */
export const serializeMovie = movie => ({
  ...serializeMovieSummary(movie),
  storyLine: movie.storyLine,
  releaseDate: movie.releaseDate,
  type: movie.type,
  language: movie.language,
  tags: movie.tags,
  trailer: movie.trailer?.url,
  director: movie.director && serializeActor(movie.director),
  writers: movie.writers.map(serializeActor),
  cast: serializeCast(movie.cast),
});

export const serializeReview = ({ _id, owner, content, rating }) => ({
  id: _id,
  owner: { id: owner?._id, name: owner?.name ?? 'Former member' },
  content,
  rating,
});
