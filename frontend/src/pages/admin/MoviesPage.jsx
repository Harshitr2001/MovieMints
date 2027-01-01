import { useState } from 'react';
import { useGetMoviesQuery } from '../../api/movies';
import { MovieRows } from '../../components/admin/MovieRows';
import { Pager } from '../../components/admin/Pager';
import { Panel } from '../../components/admin/Panel';
import { QueryState } from '../../components/StateMessage';
import { usePageTitle } from '../../hooks/usePageTitle';

const PAGE_SIZE = 10;

export const MoviesPage = () => {
  const [page, setPage] = useState(0);
  const query = useGetMoviesQuery({ pageNo: page, limit: PAGE_SIZE });
  const { movies = [], total = 0 } = query.data ?? {};
  usePageTitle('Movies');

  return (
    <Panel title="Movies">
      <QueryState
        query={query}
        isEmpty={query.data && movies.length === 0}
        emptyText="There are no movies here."
      >
        <MovieRows movies={movies} />
      </QueryState>
      <Pager
        page={page}
        pageSize={PAGE_SIZE}
        total={total}
        onChange={setPage}
      />
    </Panel>
  );
};
