"use client";

type Props = {
  query: string;
  onQueryChange: (value: string) => void;
};

export default function OrdersToolbar({ query, onQueryChange }: Props) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex min-h-11 min-w-0 items-center gap-2 rounded-lg bg-gray-50 px-4 sm:w-[240px]">
          <img
            src="/assets/icon-search-input.svg"
            alt=""
            width={17}
            height={24}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search"
            className="w-full border-0 bg-transparent text-base outline-none placeholder:text-ink/50"
          />
        </label>
        <button
          type="button"
          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-gray-50 px-4 text-base"
        >
          <img src="/assets/icon-filters.svg" alt="" width={17} height={24} />
          Filters
        </button>
      </div>

      <button
        type="button"
        className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-gray-50 px-4 text-base text-ink"
      >
        Sorted by: Most recent
        <img
          src="/assets/icon-chevron.svg"
          alt=""
          width={18}
          height={18}
          className="opacity-70"
        />
      </button>
    </div>
  );
}
