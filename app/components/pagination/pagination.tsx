type PaginationProps = {
  page: number;
  hasPrev: boolean;
  hasNext: boolean;
  onChange: (page: number) => void;
  lastPage?: number;
};

export default function Pagination({
  page,
  hasPrev,
  hasNext,
  onChange,
  lastPage,
}: PaginationProps) {
  return (
    <nav
      aria-label="Pagination"
      className="mt-6 flex items-center justify-between border-t border-gray-200 pt-4"
    >
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={!hasPrev}
        className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Previous
      </button>
      <span className="text-sm text-gray-600">
        Page {page}
        {lastPage ? ` of ${lastPage}` : null}
      </span>
      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={!hasNext}
        className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Next
      </button>
    </nav>
  );
}
