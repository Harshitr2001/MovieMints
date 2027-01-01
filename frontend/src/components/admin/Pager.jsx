import { Button } from '../Button';

export const Pager = ({ page, pageSize, total, onChange }) => {
  // Deleting the last item of the last page leaves that page empty, but still reachable from here.
  const pageCount = Math.max(Math.ceil(total / pageSize), page + 1);
  if (pageCount < 2) return null;

  return (
    <nav
      aria-label="Pages"
      className="mt-5 flex items-center justify-end gap-3"
    >
      <span className="text-subtle">
        Page {page + 1} of {pageCount}
      </span>
      <Button
        variant="outline"
        disabled={page === 0}
        onClick={() => onChange(page - 1)}
      >
        Prev
      </Button>
      <Button
        variant="outline"
        disabled={page + 1 >= pageCount}
        onClick={() => onChange(page + 1)}
      >
        Next
      </Button>
    </nav>
  );
};
