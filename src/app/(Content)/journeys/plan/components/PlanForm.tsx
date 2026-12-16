"use client";

import { useMemo, useState } from "react";
import { destinations, journeys } from "@/data/journeys";

const parties = ["Just me", "Family", "Group", "Company"] as const;
const budgets = [
  "Under $1,500",
  "$1,500 - $2,000",
  "$2,000 - $4,000",
  "$4,000 and above",
];

export default function PlanForm({
  where,
  trip,
}: {
  where?: string;
  trip?: string;
}) {
  const [destination, setDestination] = useState(
    destinations.some((place) => place.id === where) ? where! : "essaouira",
  );
  const [party, setParty] = useState<(typeof parties)[number]>("Family");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(1);
  const [sent, setSent] = useState(false);
  const options = useMemo(
    () => journeys.filter((item) => item.destinationId === destination),
    [destination],
  );

  return (
    <form
      className="rounded-2xl border border-stroke bg-white p-6 md:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      {sent ? (
        <div>
          <h2 className="m-0 font-display text-3xl font-medium">Plan received</h2>
          <p className="m-0 mt-3 text-sm leading-6 text-muted">
            No payment now. You will get an email that we received your plan.
          </p>
        </div>
      ) : (
        <>
          <h2 className="m-0 font-display text-[28px] font-medium">Your trip</h2>
          <label className="mt-5 block text-sm">
            <span className="text-muted">Where to?</span>
            <select
              name="where"
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
              className="mt-2 w-full rounded-lg border border-stroke px-3 py-3 outline-none"
            >
              {destinations.map((place) => (
                <option key={place.id} value={place.id}>
                  {place.name}
                  {place.id === "essaouira" ? ", Morocco" : ""}
                </option>
              ))}
            </select>
          </label>
          <label className="mt-4 block text-sm">
            <span className="text-muted">A journey you liked</span>
            <span className="text-muted-3"> Optional</span>
            <select
              name="trip"
              defaultValue={options.some((item) => item.id === trip) ? trip : ""}
              className="mt-2 w-full rounded-lg border border-stroke px-3 py-3 outline-none"
            >
              <option value="">No particular journey</option>
              {options.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </label>

          <p className="m-0 mt-5 text-sm text-muted">Who is travelling?</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {parties.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setParty(item);
                  if (item === "Just me") {
                    setAdults(1);
                    setChildren(0);
                  }
                }}
                className={
                  party === item
                    ? "rounded-lg bg-[#e4d9cc] px-4 py-2 text-sm font-medium"
                    : "rounded-lg bg-[#f6efe7] px-4 py-2 text-sm"
                }
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-4">
            <p className="m-0 text-sm text-muted">How many?</p>
            <Counter label="Adults" hint="18 and over" value={adults} min={1} onChange={setAdults} />
            <Counter
              label="Children"
              hint="Age bands confirmed per trip"
              value={children}
              min={0}
              onChange={setChildren}
            />
            <div className="mt-2 flex items-center justify-between rounded-lg bg-[#f6efe7] px-3 py-3 text-sm">
              <span>Total group size</span>
              <span className="font-medium">{adults + children} travellers</span>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <DateField label="From" name="from" defaultValue="2027-04-12" />
            <DateField label="To" name="to" defaultValue="2027-04-18" />
          </div>
          <label className="mt-3 flex items-center gap-2 text-sm">
            <input type="checkbox" name="flexible" defaultChecked />
            My dates are flexible
          </label>
          <label className="mt-4 block text-sm">
            <span className="text-muted">Budget per person (USD)</span>
            <span className="text-muted-3"> Optional</span>
            <select
              name="budget"
              defaultValue={budgets[1]}
              className="mt-2 w-full rounded-lg border border-stroke px-3 py-3 outline-none"
            >
              {budgets.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>

          <h2 className="m-0 mt-8 font-display text-[28px] font-medium">Your details</h2>
          <label className="mt-4 block text-sm">
            <span className="text-muted">Full name</span>
            <input
              name="name"
              required
              defaultValue="Kwame Mensah-Bello"
              className="mt-2 w-full rounded-lg border border-stroke px-3 py-3 outline-none"
            />
          </label>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="text-sm">
              <span className="text-muted">Email</span>
              <input
                type="email"
                name="email"
                required
                defaultValue="kwame.mb@mail.com"
                className="mt-2 w-full rounded-lg border border-stroke px-3 py-3 outline-none"
              />
            </label>
            <label className="text-sm">
              <span className="text-muted">Phone or WhatsApp</span>
              <input
                name="phone"
                required
                defaultValue="+1 416 555 0182"
                className="mt-2 w-full rounded-lg border border-stroke px-3 py-3 outline-none"
              />
            </label>
          </div>
          <label className="mt-3 block text-sm">
            <span className="text-muted">Anything else?</span>
            <span className="text-muted-3"> Optional</span>
            <textarea
              name="note"
              rows={4}
              defaultValue="We are a diaspora family visiting for the first time. Two grandparents, so gentle pace please."
              className="mt-2 w-full rounded-lg border border-stroke px-3 py-3 outline-none"
            />
          </label>
          <button
            type="submit"
            className="mt-6 flex w-full items-center justify-center rounded-lg bg-purple-500 px-4 py-3 text-sm font-medium text-white"
          >
            Send my trip plan
          </button>
          <p className="m-0 mt-3 text-center text-xs text-muted">
            No payment now. You will get an email that we received your plan.
          </p>
        </>
      )}
    </form>
  );
}

function Counter({
  label,
  hint,
  value,
  min,
  onChange,
}: {
  label: string;
  hint: string;
  value: number;
  min: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="mt-2 flex items-center justify-between rounded-lg border border-stroke px-3 py-3">
      <span>
        <span className="block text-sm font-medium">{label}</span>
        <span className="block text-xs text-muted">{hint}</span>
      </span>
      <span className="inline-flex items-center gap-3">
        <button
          type="button"
          className="grid size-8 place-items-center rounded-full border border-stroke"
          onClick={() => onChange(Math.max(min, value - 1))}
          aria-label={`Decrease ${label}`}
        >
          −
        </button>
        <span className="w-4 text-center text-sm">{value}</span>
        <button
          type="button"
          className="grid size-8 place-items-center rounded-full border border-stroke"
          onClick={() => onChange(value + 1)}
          aria-label={`Increase ${label}`}
        >
          +
        </button>
      </span>
    </div>
  );
}

function DateField({
  label,
  name,
  defaultValue,
}: {
  label: string;
  name: string;
  defaultValue: string;
}) {
  return (
    <label className="text-sm">
      <span className="text-muted">{label}</span>
      <input
        type="date"
        name={name}
        required
        defaultValue={defaultValue}
        className="mt-2 w-full rounded-lg border border-stroke px-3 py-3 outline-none"
      />
    </label>
  );
}
