"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ProductCard } from "@/components/ProductCard";
import { Container } from "@/components/Container";
import { byCategory, shopProducts } from "@/data/products";
import { cn } from "@/lib/cn";

const categories = [
  { slug: "blankets", label: "Blankets" },
  { slug: "shawls", label: "Shawls" },
  { slug: "throws", label: "Throws" },
  { slug: "scatters", label: "Scatters" },
] as const;

export default function Collections() {
  const params = useParams<{ category?: string }>();
  const activeSlug = (params?.category ?? "blankets").toLowerCase();
  const active =
    categories.find((c) => c.slug === activeSlug) ?? categories[0];
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    const filtered = byCategory(active.label);
    const source = filtered.length ? filtered : shopProducts();
    const base = Array.from(
      { length: Math.max(source.length, 8) },
      (_, i) => source[i % source.length],
    );
    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q),
    );
  }, [active.label, query]);

  return (
    <div className="bg-white pb-20">
      <Breadcrumb
        items={[{ label: "Home", to: "/" }, { label: "Collections" }]}
      />

      <Container className="mt-6 mb-8 flex flex-wrap items-center justify-between gap-4 max-md:flex-col max-md:items-stretch">
        <div className="inline-flex max-w-full items-center gap-0.5 overflow-x-auto rounded-pill border border-stroke bg-white p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((cat) => {
            const selected = cat.slug === active.slug;
            return (
              <Link
                key={cat.slug}
                href={`/collections/${cat.slug}`}
                className={cn(
                  "inline-flex shrink-0 items-center justify-center rounded-pill px-4 py-2 text-base leading-6 whitespace-nowrap transition-colors",
                  selected
                    ? "bg-purple-500 text-white"
                    : "bg-transparent text-ink hover:bg-marble-100",
                )}
              >
                {cat.label}
              </Link>
            );
          })}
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
          <ProductCard key={`${p.id}-${i}`} product={p} showBadge={false} />
        ))}
      </Container>
    </div>
  );
}
