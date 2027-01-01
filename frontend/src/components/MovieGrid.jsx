import { Link } from 'react-router';
import { getSmallPoster } from '../utils/format';
import { Poster } from './Poster';
import { Rating } from './Rating';

const MovieCard = ({ movie }) => (
  <Link to={`/movie/${movie.id}`} className="group block">
    <div className="overflow-hidden rounded-md">
      <Poster
        src={getSmallPoster(movie)}
        loading="lazy"
        className="transition-transform duration-300 group-hover:scale-105"
      />
    </div>
    <h3 className="mt-2 line-clamp-2 font-semibold" title={movie.title}>
      {movie.title}
    </h3>
    <Rating value={movie.reviews.ratingAvg} className="text-sm" />
  </Link>
);

export const MovieGrid = ({ movies }) => (
  <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
    {movies.map(movie => (
      <MovieCard key={movie.id} movie={movie} />
    ))}
  </div>
);

export const MovieSection = ({ title, movies }) =>
  movies?.length > 0 && (
    <section className="mt-10">
      <h2 className="mb-4 text-2xl font-semibold">{title}</h2>
      <MovieGrid movies={movies} />
    </section>
  );
