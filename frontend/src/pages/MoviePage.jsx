import { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router';
import { mediaUrl } from '../api/client';
import { useGetMovieQuery, useGetRelatedMoviesQuery } from '../api/movies';
import { Avatar } from '../components/Avatar';
import { Button, ButtonLink } from '../components/Button';
import { MovieSection } from '../components/MovieGrid';
import { ProfileModal } from '../components/ProfileModal';
import { Rating } from '../components/Rating';
import { ReviewModal } from '../components/ReviewModal';
import { QueryState } from '../components/StateMessage';
import { usePageTitle } from '../hooks/usePageTitle';
import { useSession } from '../hooks/useSession';
import { formatDate, formatReviewCount } from '../utils/format';

const Detail = ({ label, children }) => (
  <div className="flex gap-2">
    <dt className="w-28 shrink-0 text-subtle">{label}</dt>
    <dd className="flex flex-wrap gap-x-3">{children}</dd>
  </div>
);

const People = ({ people, onSelect }) =>
  people.map(person => (
    <Button key={person.id} variant="link" onClick={() => onSelect(person)}>
      {person.name}
    </Button>
  ));

const Summary = ({ movie, onRate, onSelectProfile }) => {
  const reviewsPage = `/movie/reviews/${movie.id}`;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-3xl font-semibold lg:text-4xl">{movie.title}</h1>
        {movie.status === 'private' && (
          <p className="mt-1 text-star">Private: only admins can see this.</p>
        )}
        <p className="mt-2 flex items-center gap-3">
          <Rating
            value={movie.reviews.ratingAvg}
            className="text-xl font-semibold"
          />
          <Link
            to={reviewsPage}
            className="text-subtle underline underline-offset-4 hover:text-white"
          >
            {formatReviewCount(movie.reviews.reviewCount)}
          </Link>
        </p>
      </div>
      {movie.hasReviewed ? (
        <ButtonLink variant="outline" to={reviewsPage}>
          See your review
        </ButtonLink>
      ) : (
        movie.status === 'public' && (
          <Button onClick={onRate}>Rate the movie</Button>
        )
      )}
      <dl className="space-y-2">
        {movie.director && (
          <Detail label="Director">
            <People people={[movie.director]} onSelect={onSelectProfile} />
          </Detail>
        )}
        {movie.writers.length > 0 && (
          <Detail label="Writers">
            <People people={movie.writers} onSelect={onSelectProfile} />
          </Detail>
        )}
        <Detail label="Language">{movie.language}</Detail>
        <Detail label="Release date">{formatDate(movie.releaseDate)}</Detail>
        <Detail label="Genres">{movie.genres.join(', ')}</Detail>
        <Detail label="Type">{movie.type}</Detail>
      </dl>
    </div>
  );
};

const Cast = ({ cast, onSelectProfile }) => (
  <section className="mt-10">
    <h2 className="mb-4 text-2xl font-semibold">Cast</h2>
    <ul className="grid grid-cols-3 gap-4 sm:grid-cols-[repeat(auto-fill,8rem)]">
      {cast.map(({ id, profile, roleAs }) => (
        <li key={id}>
          <button
            type="button"
            onClick={() => onSelectProfile(profile)}
            className="group flex w-full flex-col items-center text-center"
          >
            <Avatar
              name={profile.name}
              src={profile.avatar}
              className="w-24 rounded-full text-3xl"
            />
            <span className="mt-2 font-medium group-hover:underline">
              {profile.name}
            </span>
            <span className="text-sm text-subtle">as {roleAs}</span>
          </button>
        </li>
      ))}
    </ul>
  </section>
);

export const MoviePage = () => {
  const { movieId } = useParams();
  const { user } = useSession();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const query = useGetMovieQuery(movieId);
  const related = useGetRelatedMoviesQuery(movieId);
  const [isRating, setIsRating] = useState(false);
  const [profile, setProfile] = useState(null);
  const movie = query.currentData;
  usePageTitle(movie?.title);

  const handleRate = () => {
    if (!user) navigate('/auth/signin', { state: { from: pathname } });
    else if (!user.isVerified) navigate('/auth/verification');
    else setIsRating(true);
  };

  return (
    <QueryState query={query}>
      {movie && (
        <>
          <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
            <video
              key={movie.id}
              controls
              preload="metadata"
              poster={mediaUrl(movie.poster)}
              src={mediaUrl(movie.trailer)}
              aria-label={`Trailer of ${movie.title}`}
              className="aspect-video w-full rounded-lg bg-black"
            />
            <Summary
              movie={movie}
              onRate={handleRate}
              onSelectProfile={setProfile}
            />
          </div>
          <p className="mt-6 max-w-3xl text-lg text-neutral-300">
            {movie.storyLine}
          </p>
          <Cast cast={movie.cast} onSelectProfile={setProfile} />
          <MovieSection title="Related Movies" movies={related.currentData} />
        </>
      )}
      {isRating && (
        <ReviewModal movieId={movieId} onClose={() => setIsRating(false)} />
      )}
      {profile && (
        <ProfileModal profile={profile} onClose={() => setProfile(null)} />
      )}
    </QueryState>
  );
};
