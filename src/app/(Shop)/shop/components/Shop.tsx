"use client";

import { useMemo, useState } from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ProductCard } from "@/components/ProductCard";
import { Container } from "@/components/Container";
import { shopProducts } from "@/data/products";

export default function Shop() {
  const [query, setQuery] = useState("");
  const items = useMemo(() => {
    const all = shopProducts();
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="bg-white pb-20">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Shop" }]} />

      <Container className="mt-6 mb-8 flex flex-wrap items-center justify-between gap-4 max-md:flex-col max-md:items-stretch">
        <div className="inline-flex items-center rounded-pill border border-stroke bg-white p-1">
          <span className="inline-flex items-center justify-center rounded-pill bg-purple-500 px-5 py-2 text-base leading-6 text-white">
            Shop
          </span>
        </div>

        <div className="flex h-12 flex-wrap gap-2 max-md:h-auto max-md:w-full">
          <label className="flex min-h-12 min-w-0 flex-1 items-center gap-2 rounded-pill border border-stroke bg-white px-4 sm:min-w-[260px] sm:flex-none sm:w-[280px]">
            <img
              src="/assets/icon-search-input.svg"
              alt=""
              width={17}
              height={24}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pieces"
              className="w-full border-0 bg-transparent text-base outline-none placeholder:text-ink/50"
            />
          </label>
          <button
            type="button"
            className="inline-flex min-h-12 items-center gap-2 rounded-pill border border-stroke bg-white px-4 text-base"
          >
            <img src="/assets/icon-filters.svg" alt="" width={17} height={24} />
            Filters
          </button>
        </div>
      </Container>

      <Container className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((p, i) => (
          <ProductCard key={`${p.id}-${i}`} product={p} showBadge />
        ))}
      </Container>
    </div>
  );
}
