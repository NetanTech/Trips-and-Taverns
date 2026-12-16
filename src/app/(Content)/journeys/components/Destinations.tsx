import Link from "next/link";
import { Container } from "@/components/Container";
import { IconArrowRight } from "@/components/Icons";
import { destinations, journeys } from "@/data/journeys";

export default function Destinations() {
  return (
    <Container>
      <p className="section-kicker">Destinations</p>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {destinations.map((place) => {
          const count = journeys.filter(
            (trip) => trip.destinationId === place.id,
          ).length;
          return (
            <Link
              key={place.id}
              href={`/journeys/${place.id}`}
              className="flex items-stretch gap-4 rounded-2xl border border-stroke bg-white p-3 text-left"
            >
              <img
                src={place.image}
                alt=""
                className="h-[108px] w-[148px] shrink-0 rounded-xl object-cover sm:h-[124px] sm:w-[176px]"
              />
              <span className="flex min-w-0 flex-col justify-center py-1 pr-2">
                <span className="text-[10px] font-semibold uppercase tracking-[1.4px] text-purple-600">
                  {place.kicker}
                </span>
                <span className="mt-1 font-display text-[26px] leading-8 font-medium tracking-[-0.4px] text-ink">
                  {place.name}
                </span>
                <span className="mt-1 text-sm leading-5 text-muted">
                  {place.summary}
                </span>
                <span className="mt-2 inline-flex items-center gap-1 text-sm text-ink">
                  {count} {count === 1 ? "journey" : "journeys"} · Place story
                  <IconArrowRight size={14} />
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </Container>
  );
}
