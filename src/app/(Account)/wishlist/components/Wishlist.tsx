"use client";

import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ProductCard } from "@/components/ProductCard";
import { Container } from "@/components/Container";
import { IconArrowRight } from "@/components/Icons";
import { products } from "@/data/products";
import { useStore } from "@/context/StoreContext";

export default function Wishlist() {
  const { wishlistProducts } = useStore();
  const related = products.slice(0, 4);
  const items = wishlistProducts.length
    ? wishlistProducts
    : products.slice(0, 6);

  return (
    <div className="pb-20">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Wishlist" }]} />

      <Container className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </Container>

      <Container className="mt-20 mb-20">
        <div className="mb-6 flex items-end justify-between gap-2 max-md:flex-col max-md:items-start">
          <h2 className="m-0 font-display text-[clamp(32px,3.5vw,48px)] font-medium tracking-[-1.633px] text-ink">
            Related Product
          </h2>
          <Link
            href="/shop"
            className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold"
          >
            Shop all
            <IconArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={`rel-${p.id}`} product={p} />
          ))}
        </div>
      </Container>
    </div>
  );
}
