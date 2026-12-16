import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { IconArrowRight } from "@/components/Icons";
import { Container } from "@/components/Container";
import { shopProducts } from "@/data/products";

const pieces = shopProducts().slice(0, 8);

export default function RareFinds() {
  return (
    <section className="py-[85px] pb-20">
      <Container>
        <div className="mb-6 flex items-end justify-between gap-2 max-md:flex-col max-md:items-start">
          <h2 className="m-0 font-display text-[clamp(32px,3.5vw,48px)] font-medium tracking-[-1.633px] text-ink">
            Pieces worth keeping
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
          {pieces.map((p, i) => (
            <ProductCard key={`${p.id}-${i}`} product={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}
