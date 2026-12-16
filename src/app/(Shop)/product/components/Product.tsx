"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ProductCard } from "@/components/ProductCard";
import { Container } from "@/components/Container";
import { IconArrowRight } from "@/components/Icons";
import { formatNGN, getProduct, products } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/cn";

export default function Product() {
  const params = useParams<{ id?: string }>();
  const id = params?.id;
  const product = getProduct(id ?? "") ?? products[4];
  const images =
    product.images ??
    [
      product.image,
      "/assets/textile-close.webp",
      "/assets/blankets.webp",
      "/assets/hero.webp",
    ];
  const [active, setActive] = useState(0);
  const { addToCart } = useStore();
  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="pb-20">
      <Breadcrumb
        items={[
          { label: "Home", to: "/" },
          { label: "Shop", to: "/shop" },
          { label: product.name },
        ]}
      />

      <Container className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <div className="overflow-hidden rounded-sm bg-[#ddd]">
            <img
              src={images[active]}
              alt={product.name}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="mt-4 grid grid-cols-4 gap-3">
            {images.map((src, i) => (
              <button
                key={src + i}
                type="button"
                className={cn(
                  "overflow-hidden rounded-sm border bg-[#ddd]",
                  i === active ? "border-purple-500" : "border-transparent",
                )}
                onClick={() => setActive(i)}
              >
                <img
                  src={src}
                  alt=""
                  className="aspect-square w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-col">
          <p className="m-0 text-sm tracking-[-0.28px] text-muted">
            {product.category} ·{" "}
            {product.origin ?? "Sotho communities, Southern Africa"}
          </p>
          <h1 className="mt-3 font-display text-[clamp(36px,4vw,52px)] font-medium leading-[1.1] tracking-[-1.4px] text-ink">
            {product.name}
          </h1>
          <p className="mt-2 text-base text-muted">{product.subtitle}</p>
          <p className="mt-5 text-2xl font-bold tracking-[-0.48px] text-ink">
            {formatNGN(product.price)}
          </p>
          <p className="mt-5 max-w-[506px] text-base leading-6 tracking-[-0.32px] text-ink">
            {product.description ??
              "A tactile woven piece from Southern African craft traditions. Soft, generous, and made to be lived with. Ships worldwide in 7 to 14 days."}
          </p>

          <div className="mt-5 inline-flex items-center gap-2 text-sm text-[#2F7D4A]">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden
            >
              <circle
                cx="10"
                cy="10"
                r="9"
                stroke="#2F7D4A"
                strokeWidth="1.5"
              />
              <path
                d="M6 10.2 8.6 12.8 14 7.5"
                stroke="#2F7D4A"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            In stock and ready to order
          </div>

          <button
            type="button"
            className="mt-6 inline-flex min-h-14 w-full max-w-md items-center justify-center gap-2 rounded-pill bg-purple-500 px-6 text-base font-medium text-white"
            onClick={() => addToCart(product)}
          >
            Add to bag
            <img src="/assets/icon-bag.svg" alt="" width={19} height={24} />
          </button>
          <button
            type="button"
            className="mt-3 inline-flex min-h-12 w-full max-w-md items-center justify-center rounded-pill border border-stroke bg-white px-6 text-base"
          >
            Ask about this piece
          </button>
          <p className="mt-5 inline-flex items-start gap-2 text-sm leading-5 text-muted">
            <img
              src="/assets/icon-truck.svg"
              alt=""
              width={20}
              height={20}
              className="mt-0.5 shrink-0"
            />
            Delivery fee is calculated at checkout. Pickup is free in Lagos.
          </p>
        </div>
      </Container>

      <Container className="mt-20">
        <div className="mb-6 flex items-end justify-between gap-2 max-md:flex-col max-md:items-start">
          <h2 className="m-0 font-display text-[clamp(32px,3.5vw,48px)] font-medium tracking-[-1.633px] text-ink">
            Continue exploring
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
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Container>
    </div>
  );
}
