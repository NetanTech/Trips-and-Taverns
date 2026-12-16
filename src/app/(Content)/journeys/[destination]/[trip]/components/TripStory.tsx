import type { Journey } from "@/data/journeys";
import type { TripPage } from "@/data/tripPages";

export default function TripStory({
  trip,
  page,
}: {
  trip: Journey;
  page: TripPage;
}) {
  return (
    <div>
      <p className="m-0 inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-2.5 py-1 text-[11px] font-medium text-purple-600">
        <PinIcon />
        {page.regionLabel}
      </p>
      <h1 className="m-0 mt-4 font-display text-[clamp(40px,5vw,56px)] leading-[1.05] font-medium tracking-[-1.2px]">
        {trip.title}
      </h1>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
        <span className="inline-flex items-center gap-1.5">
          <ClockIcon />
          {trip.days} days, {page.nights} nights
        </span>
        <span className="inline-flex items-center gap-1.5">
          <PeopleIcon />
          {trip.partyLabel}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <PinIcon />
          {page.meetsIn}
        </span>
      </div>
      <p className="m-0 mt-6 max-w-[62ch] text-base leading-7 text-ink">
        {page.overview}
      </p>

      <h2 className="m-0 mt-12 font-display text-[32px] font-medium tracking-[-0.5px]">
        Day by day
      </h2>
      <ol className="mt-4">
        {page.itinerary.map((day, index) => (
          <li
            key={day.title}
            className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-stroke py-4"
          >
            <span className="text-xs font-semibold tracking-[0.4px] text-purple-600 uppercase">
              Day {index + 1}
            </span>
            <div>
              <p className="m-0 font-medium">{day.title}</p>
              <p className="m-0 mt-1 text-sm leading-6 text-muted">{day.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <FactList title="Included" items={page.included} mark="check" />
        <FactList title="Not included" items={page.excluded} mark="cross" />
      </div>

      <div className="mt-8 divide-y divide-stroke border-t border-stroke">
        <Note icon="pin" title="Meeting point" body={page.meetingPoint} />
        <Note icon="bag" title="What to bring" body={page.packing} />
        <Note icon="person" title="Accessibility" body={page.access} />
        <Note icon="pin" title="Arranged with" body={page.partners} />
      </div>

      <h2 className="m-0 mt-12 font-display text-[32px] font-medium tracking-[-0.5px]">
        Upcoming dates
      </h2>
      <ul className="mt-4">
        {page.departures.map((date) => (
          <li
            key={date.id}
            className="flex items-center justify-between gap-4 border-t border-stroke py-4 text-sm"
          >
            <span className="inline-flex items-center gap-2">
              <CalendarIcon />
              {date.label}
            </span>
            <span
              className={
                date.tone === "few"
                  ? "text-amber-700"
                  : "text-emerald-700"
              }
            >
              {date.places}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FactList({
  title,
  items,
  mark,
}: {
  title: string;
  items: string[];
  mark: "check" | "cross";
}) {
  return (
    <div className="rounded-2xl border border-stroke bg-white p-5">
      <h3 className="m-0 font-display text-xl font-medium">{title}</h3>
      <ul className="mt-3 flex flex-col gap-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-ink">
            <span className={mark === "check" ? "text-emerald-700" : "text-muted"}>
              {mark === "check" ? "✓" : "×"}
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Note({
  title,
  body,
}: {
  icon: string;
  title: string;
  body: string;
}) {
  return (
    <div className="py-4">
      <p className="m-0 text-sm font-semibold text-purple-600">{title}</p>
      <p className="m-0 mt-1 text-sm leading-6 text-muted">{body}</p>
    </div>
  );
}

function PinIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="M6 11s4-3.1 4-6.2A4 4 0 1 0 2 4.8C2 7.9 6 11 6 11Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <circle cx="6" cy="4.7" r="1.2" fill="currentColor" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle cx="7" cy="7" r="5.25" stroke="currentColor" strokeWidth="1.1" />
      <path
        d="M7 4.2V7.2L9 8.3"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle cx="5" cy="4.5" r="1.6" stroke="currentColor" strokeWidth="1.1" />
      <path
        d="M2.2 11.2c.4-1.8 1.5-2.7 2.8-2.7s2.4.9 2.8 2.7"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <rect x="2" y="3" width="10" height="9" rx="1.4" stroke="currentColor" strokeWidth="1.1" />
      <path d="M2 6h10M5 2v2M9 2v2" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}
