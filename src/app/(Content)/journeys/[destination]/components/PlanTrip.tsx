import Link from "next/link";
import { Container } from "@/components/Container";
import { IconArrowRight } from "@/components/Icons";
import type { Destination } from "@/data/journeys";

export default function PlanTrip({ place }: { place: Destination }) {
  return (
    <Container id="plan" className="scroll-mt-28 pb-20">
      <div className="rounded-2xl border border-stroke bg-white px-6 py-12 text-center md:px-10">
        <p className="section-kicker">Plan a trip</p>
        <h2 className="m-0 mt-4 font-display text-[clamp(32px,4vw,44px)] leading-tight font-medium tracking-[-0.8px]">
          Want to go, but on your own dates?
        </h2>
        <p className="mx-auto mt-4 max-w-[460px] text-sm leading-6 text-muted">
          Tell us who is travelling and when. We will come back with a plan and
          a quote, arranged with local partners and operators.
        </p>
        <Link
          href={`/journeys/plan?where=${place.id}`}
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-purple-500 px-5 py-3 text-sm font-medium text-white"
        >
          Plan a trip to {place.name}
          <IconArrowRight size={16} color="#ffffff" />
        </Link>
      </div>
    </Container>
  );
}
