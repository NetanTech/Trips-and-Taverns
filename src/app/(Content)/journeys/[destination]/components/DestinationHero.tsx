import Link from "next/link";
import { Container } from "@/components/Container";
import { IconArrowRight } from "@/components/Icons";
import type { Destination } from "@/data/journeys";

export default function DestinationHero({ place }: { place: Destination }) {
  return (
    <section className="relative h-[min(78vh,720px)] min-h-[560px] w-full overflow-hidden text-white">
      <img
        src={place.image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(20,16,14,0.72) 0%, rgba(20,16,14,0.28) 52%, rgba(20,16,14,0.08) 100%)",
        }}
      />
      <Container className="relative z-10 flex h-full items-end pb-16 md:items-center md:pb-0">
        <div className="max-w-[640px] py-10">
          <p className="m-0 text-[11px] font-semibold uppercase tracking-[1.8px]">
            {place.eyebrow}
          </p>
          <h1 className="m-0 mt-4 font-display text-[clamp(48px,6vw,76px)] leading-[0.95] font-medium tracking-[-2px]">
            {place.name}
          </h1>
          <p className="m-0 mt-4 max-w-[460px] text-base leading-6">
            {place.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/journeys/plan?where=${place.id}`} className="btn btn-solid">
              Plan a trip here
              <IconArrowRight size={18} color="#5F1B6F" />
            </Link>
            <a href="#goods" className="btn btn-ghost">
              Shop goods from here
              <IconArrowRight size={18} color="#ffffff" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
