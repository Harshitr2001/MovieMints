import {
  useGetAppInfoQuery,
  useGetMostRatedQuery,
  useGetMoviesQuery,
} from '../../api/movies';
import { MovieRows } from '../../components/admin/MovieRows';
import { Panel } from '../../components/admin/Panel';
import { Rating } from '../../components/Rating';
import { QueryState } from '../../components/StateMessage';
import { usePageTitle } from '../../hooks/usePageTitle';
import { formatReviewCount } from '../../utils/format';

const Total = ({ title, value }) => (
  <Panel title={title}>
    <p className="text-3xl font-semibold text-star">
      {value?.toLocaleString() ?? '-'}
    </p>
  </Panel>
);

export const DashboardPage = () => {
  const appInfo = useGetAppInfoQuery();
  const recent = useGetMoviesQuery({ pageNo: 0, limit: 5 });
  const mostRated = useGetMostRatedQuery();
  usePageTitle('Dashboard');

  return (
    <>
      <h1 className="sr-only">Dashboard</h1>
      <div className="grid gap-5 sm:grid-cols-3">
        <Total title="Total Uploads" value={appInfo.data?.movieCount} />
        <Total title="Total Reviews" value={appInfo.data?.reviewCount} />
        <Total title="Total Users" value={appInfo.data?.userCount} />
      </div>
      <div className="mt-5 grid items-start gap-5 xl:grid-cols-[2fr_1fr]">
        <Panel title="Recent Uploads">
          <QueryState
            query={recent}
            isEmpty={recent.data?.total === 0}
            emptyText="No movies yet."
          >
            <MovieRows movies={recent.data?.movies ?? []} />
          </QueryState>
        </Panel>
        <Panel title="Most Rated Movies">
          <QueryState
            query={mostRated}
            isEmpty={mostRated.data?.length === 0}
            emptyText="No movies yet."
          >
            <ul className="divide-y divide-line">
              {mostRated.data?.map(({ id, title, reviews }) => (
                <li key={id} className="py-3">
                  <p className="font-semibold">{title}</p>
                  <p className="flex gap-3">
                    <Rating value={reviews.ratingAvg} />
                    {reviews.reviewCount > 0 && (
                      <span className="text-subtle">
                        {formatReviewCount(reviews.reviewCount)}
                      </span>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </QueryState>
        </Panel>
      </div>
    </>
  );
};
