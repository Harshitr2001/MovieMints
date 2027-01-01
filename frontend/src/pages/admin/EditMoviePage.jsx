import { useNavigate, useParams } from 'react-router';
import {
  useGetMovieForUpdateQuery,
  useUpdateMovieMutation,
} from '../../api/movies';
import { MovieForm } from '../../components/admin/MovieForm';
import { QueryState } from '../../components/StateMessage';
import { useAction } from '../../hooks/useAction';
import { usePageTitle } from '../../hooks/usePageTitle';

export const EditMoviePage = () => {
  const { movieId } = useParams();
  const query = useGetMovieForUpdateQuery(movieId, {
    refetchOnMountOrArgChange: true,
  });
  const [updateMovie, { isLoading }] = useUpdateMovieMutation();
  const navigate = useNavigate();
  const run = useAction();
  const movie = query.currentData;
  usePageTitle(movie ? `Edit ${movie.title}` : 'Edit movie');

  const handleSubmit = async data => {
    const updated = await run(
      updateMovie({ id: movieId, data }),
      ({ message }) => message
    );
    if (updated) navigate('/movies');
  };

  return (
    <>
      <h1 className="mb-4 text-2xl font-semibold">Edit movie</h1>
      <QueryState query={query}>
        {movie && (
          <MovieForm
            key={movie.id}
            movie={movie}
            button="Save movie"
            busy={isLoading}
            onSubmit={handleSubmit}
          />
        )}
      </QueryState>
    </>
  );
};
