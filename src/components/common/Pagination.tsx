import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  const pages: number[] = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
      pages.push(i);
    }
  }

  return (
    <nav
      aria-label="Catalog pagination"
      className="flex flex-wrap items-center justify-center gap-1.5 pt-8 border-t border-[#E5E5E5]"
    >
      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-medium text-[#171717] bg-white border border-[#E5E5E5] rounded-[8px] hover:border-[#B5122B] disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0"
      >
        <ChevronLeft className="w-4 h-4" />
        Prev
      </button>

      {pages.map((p, idx) => {
        const prev = pages[idx - 1];
        const showEllipsis = prev !== undefined && p - prev > 1;
        return (
          <React.Fragment key={p}>
            {showEllipsis && <span className="px-2 text-sm text-[#777777] select-none">…</span>}
            <button
              type="button"
              onClick={() => onPageChange(p)}
              aria-current={p === currentPage ? 'page' : undefined}
              className={`min-w-[36px] sm:min-w-[40px] h-9 sm:h-10 px-2.5 sm:px-3 text-xs sm:text-sm font-semibold rounded-[8px] tabular-nums transition-colors whitespace-nowrap shrink-0 ${
                p === currentPage
                  ? 'bg-[#B5122B] text-white'
                  : 'bg-white text-[#171717] border border-[#E5E5E5] hover:border-[#B5122B]'
              }`}
            >
              {p}
            </button>
          </React.Fragment>
        );
      })}

      <button
        type="button"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-medium text-[#171717] bg-white border border-[#E5E5E5] rounded-[8px] hover:border-[#B5122B] disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0"
      >
        Next
        <ChevronRight className="w-4 h-4" />
      </button>
    </nav>
  );
};
