import Link from "next/link";
import { IconArrowRight } from "@/components/Icons";
import { Container } from "@/components/Container";

function CatLabel({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="absolute bottom-4 left-4 z-10 flex max-w-[calc(100%-2rem)] flex-col items-start gap-2">
      <h3 className="m-0 font-display text-[clamp(22px,1.95vw,28px)] font-bold leading-8 tracking-[-0.56px] text-white">
        {title}
      </h3>
      <span className="inline-flex flex-wrap items-center gap-2 text-sm font-medium leading-5 tracking-[-0.28px] text-white">
        {subtitle}
        <IconArrowRight size={20} color="#fff" />
      </span>
    </div>
  );
}

export default function Categories() {
  return (
    <section className="w-full bg-marble-200 py-14 md:py-20">
      <Container className="flex flex-col items-center gap-8">
        <div className="w-full max-w-[524px] text-center">
          <h2 className="mb-2 font-display text-[clamp(32px,3.24vw,46.656px)] font-medium leading-[1.05] tracking-[-1.633px] text-purple-500">
            Made to be lived with
          </h2>
          <p className="m-0 text-base leading-6 tracking-[-0.32px] text-black">
            Heritage pieces chosen with a collector&apos;s eye and a
            traveller&apos;s curiosity.
          </p>
        </div>

        <div className="flex w-full min-w-0 flex-col gap-6 lg:flex-row">
          <Link
            href="/collections/blankets"
            className="relative block min-h-[220px] w-full overflow-hidden bg-black text-white lg:aspect-auto lg:min-h-0 lg:flex-[511_1_0]"
          >
            <img
              src="/assets/blankets.webp"
              alt=""
              className="absolute inset-0 h-full w-full max-w-none object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/60 to-transparent" />
            <CatLabel title="Blankets" subtitle="Weight, warmth, ceremony" />
          </Link>

          <div className="flex min-w-0 flex-1 flex-col gap-6 lg:flex-[725.5_1_0]">
            <div className="flex min-w-0 flex-col gap-6 sm:flex-row">
              <Link
                href="/collections/shawls"
                className="relative block aspect-[16/10] min-h-[220px] min-w-0 flex-1 overflow-hidden bg-black text-white sm:aspect-[350.5/240]"
              >
                <img
                  src="/assets/hero.webp"
                  alt=""
                  className="absolute inset-0 h-full w-full max-w-none object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/60 to-transparent" />
                <CatLabel title="Shawls" subtitle="wearable stories" />
              </Link>
              <Link
                href="/collections/throws"
                className="relative block aspect-[16/10] min-h-[220px] min-w-0 flex-1 overflow-hidden bg-black text-white sm:aspect-[350.5/240]"
              >
                <img
                  src="/assets/cart-item-1.webp"
                  alt=""
                  className="absolute inset-0 h-full w-full max-w-none object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/60 to-transparent" />
                <CatLabel title="Throws" subtitle="Texture for every room" />
              </Link>
            </div>

            <Link
              href="/collections/scatters"
              className="relative block aspect-[16/10] min-h-[220px] w-full overflow-hidden bg-black text-white lg:aspect-[725.5/240]"
            >
              <img
                src="/assets/scatters.webp"
                alt=""
                className="absolute inset-0 h-full w-full max-w-none object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/60 to-transparent" />
              <CatLabel title="Scatters" subtitle="small pieces, rich detail" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
