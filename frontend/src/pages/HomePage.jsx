import { useGetLatestUploadsQuery, useGetTopRatedQuery } from '../api/movies';
import { HeroSlideshow } from '../components/HeroSlideshow';
import { MovieSection } from '../components/MovieGrid';
import { QueryState } from '../components/StateMessage';
import { usePageTitle } from '../hooks/usePageTitle';

export const HomePage = () => {
  const latest = useGetLatestUploadsQuery();
  const films = useGetTopRatedQuery('Film');
  const webSeries = useGetTopRatedQuery('Web Series');
  const tvSeries = useGetTopRatedQuery('TV Series');
  usePageTitle();

  return (
    <QueryState
      query={latest}
      isEmpty={latest.data?.length === 0}
      emptyText="No movies have been added yet."
    >
      <h1 className="sr-only">Bollywood movies and series</h1>
      {latest.data && <HeroSlideshow movies={latest.data} />}
      <MovieSection title="Viewers choice (Movies)" movies={films.data} />
      <MovieSection
        title="Viewers choice (Web Series)"
        movies={webSeries.data}
      />
      <MovieSection title="Viewers choice (TV Series)" movies={tvSeries.data} />
    </QueryState>
  );
};
