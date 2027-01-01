import { ImSpinner3 } from 'react-icons/im';
import { Button } from './Button';

export const Loader = ({ className = 'py-20' }) => (
  <div
    role="status"
    className={`flex items-center justify-center gap-3 text-subtle ${className}`}
  >
    <ImSpinner3 className="animate-spin" aria-hidden />
    Please wait
  </div>
);

export const StateMessage = ({ title, children }) => (
  <div className="flex flex-col items-center gap-4 px-4 py-16 text-center">
    <p className="text-lg text-subtle">{title}</p>
    {children}
  </div>
);

/** Shows the loading, error or empty state of a query, and the content once there is some. */
export const QueryState = ({ query, isEmpty, emptyText, children }) => {
  if (query.isLoading) return <Loader />;
  if (query.error) {
    return (
      <StateMessage title={query.error.message}>
        {query.error.status !== 404 && (
          <Button variant="outline" onClick={query.refetch}>
            Try again
          </Button>
        )}
      </StateMessage>
    );
  }
  return isEmpty ? <StateMessage title={emptyText} /> : children;
};
