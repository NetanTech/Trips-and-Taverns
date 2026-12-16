import Link from "next/link";
import { Container } from "@/components/Container";
import { IconArrowRight } from "@/components/Icons";

export default function Hero() {
  return (
    <section className="relative h-[min(72vh,640px)] min-h-[520px] w-full overflow-hidden text-white">
      <img
        src="/assets/journey-hero.png"
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[center_22%]"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(25,17,17,0.78) 0%, rgba(30,20,20,0.38) 48%, rgba(30,20,20,0.12) 100%)",
        }}
      />
      <Container className="relative z-10 flex h-full items-center">
        <div className="max-w-[680px] py-16">
          <p className="m-0 text-[11px] font-semibold uppercase leading-[16.5px] tracking-[1.76px]">
            Journeys · Inland travel advisor
          </p>
          <h1 className="m-0 mt-4 font-display text-[clamp(46px,6vw,76px)] font-medium leading-[0.95] tracking-[-2px]">
            Go where it is made.
          </h1>
          <p className="m-0 mt-4 max-w-[460px] text-base leading-6 tracking-[-0.32px]">
            Trips to the places our goods come from, arranged with local
            partners and operators.
          </p>
          <Link href="/journeys/plan" className="btn btn-solid mt-8">
            Plan a trip
            <IconArrowRight size={20} color="#5F1B6F" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
