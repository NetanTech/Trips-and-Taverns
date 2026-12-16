import Link from "next/link";
import { Container } from "@/components/Container";
import { IconArrowRight } from "@/components/Icons";
import { journeys, type Destination } from "@/data/journeys";

export default function TripsFromHere({ place }: { place: Destination }) {
  const trips = journeys.filter((trip) => trip.destinationId === place.id);

  return (
    <Container className="pb-16 md:pb-20">
      <div className="rounded-2xl border border-stroke bg-white px-5 py-8 md:px-8">
        <p className="section-kicker">Trips from here</p>
        <h2 className="m-0 mt-3 font-display text-[clamp(28px,3vw,40px)] leading-tight font-medium tracking-[-0.6px]">
          Go to the {place.name}
        </h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {trips.map((trip) => (
            <article key={trip.id}>
              <div className="relative">
                <img
                  src={trip.image}
                  alt=""
                  className="aspect-[16/10] w-full rounded-xl object-cover"
                />
                <span className="absolute top-3 left-3 rounded-md bg-white px-2 py-1 text-[10px] font-semibold tracking-[0.4px] text-purple-600 uppercase">
                  {trip.badge}
                </span>
              </div>
              <p className="m-0 mt-3 text-[11px] font-medium text-purple-600">
                {trip.place}
              </p>
              <h3 className="m-0 mt-1 font-display text-[26px] leading-8 font-medium">
                {trip.title}
              </h3>
              <p className="m-0 mt-2 text-sm leading-6 text-muted">{trip.summary}</p>
              <p className="m-0 mt-3 text-xs text-muted">
                {trip.days} {trip.days === 1 ? "day" : "days"} · {trip.partyLabel}
              </p>
              <div className="mt-4 flex items-center justify-between gap-4">
                <p className="m-0 text-sm font-medium">{trip.priceLabel}</p>
                <Link
                  href={`/journeys/${place.id}/${trip.id}`}
                  className="inline-flex items-center gap-1 text-sm font-medium text-purple-500"
                >
                  View trip
                  <IconArrowRight size={14} color="#5F1B6F" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Container>
  );
}
