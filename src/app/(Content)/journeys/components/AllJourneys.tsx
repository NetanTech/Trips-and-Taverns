"use client";

import Link from "next/link";
import { Container } from "@/components/Container";
import { IconArrowRight } from "@/components/Icons";
import { useJourneyState } from "./JourneyState";

export default function AllJourneys() {
  const { visible: items } = useJourneyState();
  return (
    <Container id="journeys" className="scroll-mt-28 pt-14 pb-6">
      <p className="section-kicker">All journeys</p>
      {items.length === 0 ? (
        <p className="mt-6 text-base text-muted">
          No journeys match these filters.
        </p>
      ) : (
        <div className="mt-4 grid gap-x-6 gap-y-10 md:grid-cols-2">
          {items.map((trip) => (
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
              <p className="m-0 mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium text-purple-600">
                <PinIcon />
                {trip.place}
              </p>
              <h2 className="m-0 mt-2 font-display text-[26px] leading-8 font-medium tracking-[-0.4px]">
                {trip.title}
              </h2>
              <p className="m-0 mt-2 text-sm leading-6 text-muted">{trip.summary}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <ClockIcon />
                  {trip.days} {trip.days === 1 ? "day" : "days"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <PeopleIcon />
                  {trip.partyLabel}
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4">
                <p className="m-0 text-sm font-medium tracking-[-0.2px]">
                  {trip.priceLabel}
                </p>
                <Link
                  href={`/journeys/${trip.destinationId}/${trip.id}`}
                  className="inline-flex items-center gap-1 text-sm font-medium text-purple-500"
                >
                  View trip
                  <IconArrowRight size={14} color="#5F1B6F" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
      <p className="m-0 mt-8 text-xs leading-5 text-muted">
        All journeys are arranged with local partners and operators. Child
        pricing confirmed per trip.
      </p>
    </Container>
  );
}

// updated icons from https://iconmonstr.com/location-1-svg/ and https://iconmonstr.com/clock-1-svg/
function PinIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="M6 11s4-3.1 4-6.2A4 4 0 1 0 2 4.8C2 7.9 6 11 6 11Z"
        stroke="#5F1B6F"
        strokeWidth="1.1"
      />
      <circle cx="6" cy="4.7" r="1.2" fill="#5F1B6F" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle cx="7" cy="7" r="5.25" stroke="#69625e" strokeWidth="1.1" />
      <path
        d="M7 4.2V7.2L9 8.3"
        stroke="#69625e"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle cx="5" cy="4.5" r="1.6" stroke="#69625e" strokeWidth="1.1" />
      <path
        d="M2.2 11.2c.4-1.8 1.5-2.7 2.8-2.7s2.4.9 2.8 2.7"
        stroke="#69625e"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <circle cx="9.4" cy="5" r="1.3" stroke="#69625e" strokeWidth="1.1" />
      <path
        d="M9.2 8.6c.9.3 1.6 1 1.9 2.1"
        stroke="#69625e"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}
