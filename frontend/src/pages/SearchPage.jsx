import { useSearchParams } from 'react-router';
import { useSearchPublicMoviesQuery } from '../api/movies';
import { MovieGrid } from '../components/MovieGrid';
import { QueryState, StateMessage } from '../components/StateMessage';
import { usePageTitle } from '../hooks/usePageTitle';

export const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const title = searchParams.get('title')?.trim() ?? '';
  const query = useSearchPublicMoviesQuery(title, { skip: !title });
  usePageTitle(title && `Search: ${title}`);

  if (!title) return <StateMessage title="Type a title to search for." />;

  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold">
        <span className="font-normal text-subtle">Results for: </span>
        {title}
      </h1>
      <QueryState
        query={query}
        isEmpty={query.data?.length === 0}
        emptyText="No movie with that title was found."
      >
        <MovieGrid movies={query.data ?? []} />
      </QueryState>
    </>
  );
};
