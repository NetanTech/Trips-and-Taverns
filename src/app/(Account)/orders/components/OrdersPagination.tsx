"use client";

import { cn } from "@/lib/cn";
import { pageNumbers } from "./data";

type Props = {
  page: number;
  onPageChange: (page: number) => void;
};

export default function OrdersPagination({ page, onPageChange }: Props) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
      <p className="m-0 text-sm text-muted">Page {page} of 30</p>

      <div className="flex items-center gap-2">
        {pageNumbers.map((n, i) =>
          n === "…" ? (
            <span key={`ellipsis-${i}`} className="px-1 text-sm text-muted">
              …
            </span>
          ) : (
            <button
              key={n}
              type="button"
              onClick={() => onPageChange(n)}
              className={cn(
                "grid size-9 place-items-center rounded-md text-sm",
                page === n
                  ? "border border-ink text-ink"
                  : "text-muted hover:text-ink",
              )}
            >
              {n}
            </button>
          ),
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Previous page"
          onClick={() => onPageChange(Math.max(1, page - 1))}
          className="grid size-10 place-items-center rounded-full border border-stroke bg-white"
        >
          <img src="/assets/icon-arrow-left.svg" alt="" width={16} height={16} />
        </button>
        <button
          type="button"
          aria-label="Next page"
          onClick={() => onPageChange(Math.min(30, page + 1))}
          className="grid size-10 place-items-center rounded-full border border-stroke bg-white"
        >
          <img
            src="/assets/icon-arrow-right-pag.svg"
            alt=""
            width={16}
            height={16}
          />
        </button>
      </div>
    </div>
  );
}
