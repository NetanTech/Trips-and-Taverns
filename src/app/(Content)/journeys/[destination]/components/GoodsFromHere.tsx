import Link from "next/link";
import { Container } from "@/components/Container";
import { ProductCard } from "@/components/ProductCard";
import { IconArrowRight } from "@/components/Icons";
import { getProduct } from "@/data/products";
import type { Destination } from "@/data/journeys";

export default function GoodsFromHere({ place }: { place: Destination }) {
  const items = place.productIds
    .map((id) => getProduct(id))
    .filter((item) => item !== undefined);

  return (
    <Container id="goods" className="scroll-mt-28 pb-16 md:pb-20">
      <div className="rounded-2xl border border-stroke bg-white px-5 py-8 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-kicker">Goods from here</p>
            <h2 className="m-0 mt-3 font-display text-[clamp(28px,3vw,40px)] leading-tight font-medium tracking-[-0.6px]">
              Made in the {place.name}
            </h2>
          </div>
          <Link
            href={place.shopHref}
            className="inline-flex items-center gap-1 text-sm font-medium text-purple-500"
          >
            Shop all
            <IconArrowRight size={14} color="#5F1B6F" />
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} showBadge={false} />
          ))}
        </div>
      </div>
    </Container>
  );
}
