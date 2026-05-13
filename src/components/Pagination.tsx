interface PaginationProps {
  currentPage: number;
  totalPage: number;
  onPageChange: (page: number) => void;
}
export function Pagination({
  currentPage,
  onPageChange,
  totalPage,
}: PaginationProps) {
  if (totalPage <= 1) return null;
  const canGoPrev = currentPage > 1;
  const canGoNext = currentPage < totalPage;
  const pages = Array.from({ length: totalPage }, (_, i) => i + 1);
  const baseBtn =
    "min-w-9 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm transition hover:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-gray-300";
  const activeBtn =
    "min-w-9 rounded-md border border-indigo-500 bg-indigo-500 px-3 py-1.5 text-sm text-white";

  return (
    <nav
      className="flex flex-wrap justify-center gap-1.5"
      aria-label="Pagination"
    >
      <button
        type="button"
        className={baseBtn}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={!canGoPrev}
      >
        Previous
      </button>
      {pages.map((page) => {
        const isActive = currentPage === page;
        return (
          <button
            key={page}
            type="button"
            className={isActive ? activeBtn : baseBtn}
            onClick={() => onPageChange(page)}
            aria-current={isActive ? "page" : undefined}
          >
            {page}
          </button>
        );
      })}
      <button
        type="button"
        className={baseBtn}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={!canGoNext}
      >
        Next
      </button>
    </nav>
  );
}
