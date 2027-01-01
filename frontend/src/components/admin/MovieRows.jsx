import { useState } from 'react';
import { BsBoxArrowUpRight, BsPencilSquare, BsTrash } from 'react-icons/bs';
import { Link } from 'react-router';
import { useDeleteMovieMutation } from '../../api/movies';
import { useAction } from '../../hooks/useAction';
import { getSmallPoster } from '../../utils/format';
import { Button, ButtonLink } from '../Button';
import { ConfirmModal } from '../ConfirmModal';
import { Poster } from '../Poster';

const StatusBadge = ({ status }) => (
  <span
    className={`rounded-full border px-2.5 py-0.5 text-xs capitalize ${
      status === 'public'
        ? 'border-green-500/50 text-green-400'
        : 'border-star/50 text-star'
    }`}
  >
    {status}
  </span>
);

const MovieRow = ({ movie }) => {
  const [isConfirming, setIsConfirming] = useState(false);
  const [deleteMovie, { isLoading }] = useDeleteMovieMutation();
  const run = useAction();

  const handleDelete = async () => {
    await run(deleteMovie(movie.id), ({ message }) => message);
    setIsConfirming(false);
  };

  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
      <div className="w-24 shrink-0 overflow-hidden rounded-sm">
        <Poster src={getSmallPoster(movie)} />
      </div>
      <div className="min-w-0 flex-1">
        <Link
          to={`/movie/${movie.id}`}
          className="font-semibold hover:underline"
        >
          {movie.title}
        </Link>
        <p className="text-sm text-subtle">{movie.genres.join(', ')}</p>
      </div>
      <div className="flex items-center max-sm:w-full max-sm:justify-end">
        <StatusBadge status={movie.status} />
        <Button
          variant="icon"
          aria-label={`Delete ${movie.title}`}
          onClick={() => setIsConfirming(true)}
          className="ml-3"
        >
          <BsTrash />
        </Button>
        <ButtonLink
          variant="icon"
          aria-label={`Edit ${movie.title}`}
          to={`/movies/${movie.id}/edit`}
        >
          <BsPencilSquare />
        </ButtonLink>
        <ButtonLink
          variant="icon"
          aria-label={`Open ${movie.title}`}
          to={`/movie/${movie.id}`}
        >
          <BsBoxArrowUpRight />
        </ButtonLink>
      </div>
      {isConfirming && (
        <ConfirmModal
          busy={isLoading}
          onConfirm={handleDelete}
          onClose={() => setIsConfirming(false)}
        >
          This removes &quot;{movie.title}&quot; and all its reviews
          permanently.
        </ConfirmModal>
      )}
    </li>
  );
};

export const MovieRows = ({ movies }) => (
  <ul className="divide-y divide-line">
    {movies.map(movie => (
      <MovieRow key={movie.id} movie={movie} />
    ))}
  </ul>
);
