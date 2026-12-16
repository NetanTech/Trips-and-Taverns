"use client";

import Link from "next/link";
import { formatNGN, type Product } from "../data/products";
import { useStore } from "../context/StoreContext";
import { IconPlus } from "./Icons";
import { cn } from "@/lib/cn";

type Props = {
  product: Product;
  showBadge?: boolean;
};

export function ProductCard({ product, showBadge = true }: Props) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const wished = isWishlisted(product.id);

  return (
    <article className="flex w-full min-w-0 max-w-full flex-col gap-4">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-[#ddd]">
        <Link href={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </Link>
        {showBadge && (
          <span className="absolute top-4 left-4 rounded-pill bg-[rgba(252,250,246,0.88)] px-2.5 py-1.5 text-[10px] leading-[15px] tracking-[0.8px] text-ink uppercase">
            {product.category}
          </span>
        )}
        <button
          type="button"
          className={cn(
            "absolute top-4 right-4 grid aspect-square h-9 w-9 min-w-9 shrink-0 place-items-center rounded-full",
            wished ? "bg-[#eee2f0]" : "bg-[rgba(252,250,246,0.88)]",
          )}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => toggleWishlist(product.id)}
        >
          <img
            src="/assets/icon-heart-card.svg"
            alt=""
            width={18}
            height={24}
            className="max-w-none object-contain"
          />
        </button>
      </div>

      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <Link href={`/product/${product.id}`}>
            <h3 className="m-0 text-base font-bold leading-6 tracking-[-0.32px] text-ink">
              {product.name}
            </h3>
          </Link>
          <p className="m-0 text-xs leading-5 tracking-[-0.24px] text-muted">
            {product.subtitle}
          </p>
        </div>
        <p className="m-0 whitespace-nowrap text-base font-bold leading-6 tracking-[-0.32px]">
          {formatNGN(product.price)}
        </p>
      </div>

      <button
        type="button"
        className="flex w-full items-center justify-center gap-2 rounded-[40px] border border-black px-6 py-3 text-base leading-6 tracking-[-0.32px] opacity-80 hover:bg-marble-100 hover:opacity-100"
        onClick={() => addToCart(product)}
      >
        Add to bag
        <IconPlus />
      </button>
    </article>
  );
}
