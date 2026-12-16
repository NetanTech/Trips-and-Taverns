import Link from "next/link";
import { IconArrowRight } from "@/components/Icons";
import { Container } from "@/components/Container";

export default function Hero() {
  return (
    <section className="relative h-[680px] w-full overflow-hidden text-white max-md:h-auto max-md:min-h-[560px]">
      <img
        className="absolute inset-0 h-full w-full max-w-none object-cover object-center"
        src="/assets/hero.webp"
        alt=""
        fetchPriority="high"
        decoding="async"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(25,17,17,0.77) 0%, rgba(30,20,20,0.34) 50%, rgba(30,20,20,0) 82%), linear-gradient(0deg, rgba(20,15,14,0.4) 0%, rgba(20,15,14,0) 55%)",
        }}
      />
      <Container className="relative z-10 h-full">
        <div className="flex max-w-[680px] flex-col gap-4 pt-[133px] max-md:max-w-none max-md:py-[72px]">
          <p className="m-0 text-[11px] font-semibold uppercase leading-[16.5px] tracking-[1.76px]">
            Rare finds · Made by women · From the source
          </p>
          <h1 className="m-0 font-display text-[clamp(48px,7vw,82px)] font-medium leading-none tracking-[-2.86px] max-md:text-[42px] max-md:tracking-[-1.4px]">
            Stories you wrap around.
          </h1>
          <p className="m-0 max-w-[469px] text-base leading-6 tracking-[-0.32px]">
            Basotho textiles from Sotho communities in Southern Africa, and pure
            argan oil from Essaouira, Morocco. Soft, rare, rooted in place.
          </p>
          <div className="mt-2 flex flex-wrap gap-4 max-md:flex-col max-md:items-stretch">
            <Link href="/shop" className="btn btn-solid max-md:w-full">
              Shop the finds
              <IconArrowRight size={20} color="#5F1B6F" />
            </Link>
            <Link href="/our-story" className="btn btn-ghost max-md:w-full">
              Meet the makers
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
