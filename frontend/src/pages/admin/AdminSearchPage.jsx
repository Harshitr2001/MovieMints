import { useSearchParams } from 'react-router';
import { useSearchMoviesQuery } from '../../api/movies';
import { MovieRows } from '../../components/admin/MovieRows';
import { Panel } from '../../components/admin/Panel';
import { QueryState, StateMessage } from '../../components/StateMessage';
import { usePageTitle } from '../../hooks/usePageTitle';

export const AdminSearchPage = () => {
  const [searchParams] = useSearchParams();
  const title = searchParams.get('title')?.trim() ?? '';
  const query = useSearchMoviesQuery(title, { skip: !title });
  usePageTitle(title && `Search: ${title}`);

  if (!title) return <StateMessage title="Type a title to search for." />;

  return (
    <Panel title={`Results for "${title}"`}>
      <QueryState
        query={query}
        isEmpty={query.data?.length === 0}
        emptyText="No movie with that title was found."
      >
        <MovieRows movies={query.data ?? []} />
      </QueryState>
    </Panel>
  );
};
