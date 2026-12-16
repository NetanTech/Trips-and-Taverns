"use client";

import { useMemo, useState } from "react";
import type { Journey } from "@/data/journeys";
import type { TripPage } from "@/data/tripPages";
import { cn } from "@/lib/cn";

const depositRate = 0.3;

export default function BookingCard({
  trip,
  page,
}: {
  trip: Journey;
  page: TripPage;
}) {
  const quoteOnly = page.adultPrice == null;
  const [mode, setMode] = useState<"book" | "quote">(quoteOnly ? "quote" : "book");
  const [departure, setDeparture] = useState(page.departures[0]?.id ?? "");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(1);
  const [sent, setSent] = useState<"deposit" | "quote" | null>(null);

  const adultTotal = (page.adultPrice ?? 0) * adults;
  const deposit = Math.round(adultTotal * depositRate);
  const travellers = adults + children;

  const money = useMemo(
    () =>
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
      }),
    [],
  );

  return (
    <aside className="rounded-2xl border border-stroke bg-white p-5 lg:sticky lg:top-28">
      <h2 className="m-0 font-display text-[28px] leading-8 font-medium tracking-[-0.4px]">
        {trip.priceLabel}
      </h2>
      <p className="m-0 mt-2 text-xs leading-5 text-muted">
        Child prices confirmed per trip. Arranged with local partners and
        operators.
      </p>

      {!quoteOnly && (
        <div className="mt-5 grid grid-cols-2 gap-2 rounded-lg bg-[#f6efe7] p-1">
          {(["book", "quote"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setMode(item);
                setSent(null);
              }}
              className={cn(
                "rounded-md px-3 py-2 text-sm",
                mode === item ? "bg-white font-medium text-ink" : "text-muted",
              )}
            >
              {item === "book" ? "Book online" : "Request a quote"}
            </button>
          ))}
        </div>
      )}

      {sent === "deposit" ? (
        <p className="mt-6 text-sm leading-6">
          Deposit request saved for {travellers} travellers. No payment is taken
          on this page yet.
        </p>
      ) : sent === "quote" ? (
        <p className="mt-6 text-sm leading-6">
          Quote requested. We will reply by email with a plan. No payment now.
        </p>
      ) : mode === "book" && !quoteOnly ? (
        <BookPanel
          page={page}
          departure={departure}
          onDeparture={setDeparture}
          adults={adults}
          children={children}
          setAdults={setAdults}
          setChildren={setChildren}
          travellers={travellers}
          adultTotal={money.format(adultTotal)}
          deposit={money.format(deposit)}
          onPay={() => setSent("deposit")}
        />
      ) : (
        <QuotePanel
          adults={adults}
          children={children}
          setAdults={setAdults}
          setChildren={setChildren}
          travellers={travellers}
          onSubmit={() => setSent("quote")}
        />
      )}
    </aside>
  );
}

function BookPanel({
  page,
  departure,
  onDeparture,
  adults,
  children,
  setAdults,
  setChildren,
  travellers,
  adultTotal,
  deposit,
  onPay,
}: {
  page: TripPage;
  departure: string;
  onDeparture: (id: string) => void;
  adults: number;
  children: number;
  setAdults: (value: number) => void;
  setChildren: (value: number) => void;
  travellers: number;
  adultTotal: string;
  deposit: string;
  onPay: () => void;
}) {
  return (
    <div className="mt-5">
      <label className="block text-sm">
        <span className="text-muted">Departure</span>
        <select
          value={departure}
          onChange={(event) => onDeparture(event.target.value)}
          className="mt-2 w-full rounded-lg border border-stroke bg-white px-3 py-3 text-sm outline-none"
        >
          {page.departures.map((date) => (
            <option key={date.id} value={date.id}>
              {date.label}
            </option>
          ))}
        </select>
      </label>
      <Party
        adults={adults}
        children={children}
        setAdults={setAdults}
        setChildren={setChildren}
        travellers={travellers}
      />
      <div className="mt-4 flex flex-col gap-2 text-sm">
        <Row label={`${adults} adults × ${page.adultPrice?.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}`} value={adultTotal} />
        <Row label={`${children} child`} value="Price confirmed per trip" />
      </div>
      <div className="mt-4 border-t border-stroke pt-4">
        <div className="flex items-baseline justify-between">
          <p className="m-0 text-sm font-medium">Deposit due today</p>
          <p className="m-0 text-lg font-semibold">{deposit}</p>
        </div>
        <p className="m-0 mt-1 text-xs text-muted">
          Balance due before departure, date per booking terms.
        </p>
      </div>
      <button
        type="button"
        onClick={onPay}
        className="mt-4 flex w-full items-center justify-center rounded-lg bg-purple-500 px-4 py-3 text-sm font-medium text-white"
      >
        Pay deposit {deposit}
      </button>
      <p className="m-0 mt-3 text-xs leading-5 text-muted">
        NGN via Paystack in Nigeria. USD via Stripe elsewhere. After paying,
        you add each traveller's details.
      </p>
      <p className="m-0 mt-3 rounded-lg bg-[#f8efe4] px-3 py-2 text-xs text-[#9a6a32]">
        Phase 3: deposit amount and balance rules pending client
      </p>
    </div>
  );
}

function QuotePanel({
  adults,
  children,
  setAdults,
  setChildren,
  travellers,
  onSubmit,
}: {
  adults: number;
  children: number;
  setAdults: (value: number) => void;
  setChildren: (value: number) => void;
  travellers: number;
  onSubmit: () => void;
}) {
  return (
    <form
      className="mt-5 flex flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <Field label="Preferred dates" name="dates" defaultValue="March 2027, flexible" />
      <Party
        adults={adults}
        children={children}
        setAdults={setAdults}
        setChildren={setChildren}
        travellers={travellers}
      />
      <Field label="Full name" name="name" defaultValue="Chiamaka Eze" />
      <Field label="Email" name="email" type="email" defaultValue="chiamaka.eze@email.com" />
      <Field label="Phone or WhatsApp" name="phone" defaultValue="+234 802 555 0147" />
      <label className="text-sm">
        <span className="text-muted">Anything we should know?</span>
        <textarea
          name="note"
          rows={3}
          defaultValue="Travelling with my mother and son (9). We would like a slower pace."
          className="mt-2 w-full rounded-lg border border-stroke px-3 py-2 outline-none"
        />
      </label>
      <button
        type="submit"
        className="mt-2 flex w-full items-center justify-center rounded-lg bg-purple-500 px-4 py-3 text-sm font-medium text-white"
      >
        Request a quote
      </button>
      <p className="m-0 text-xs leading-5 text-muted">
        No payment now. We confirm by email and send a quote. Travellers and
        dates carry into your enquiry.
      </p>
    </form>
  );
}

function Party({
  adults,
  children,
  setAdults,
  setChildren,
  travellers,
}: {
  adults: number;
  children: number;
  setAdults: (value: number) => void;
  setChildren: (value: number) => void;
  travellers: number;
}) {
  return (
    <div className="mt-4">
      <p className="m-0 text-sm text-muted">Who is travelling?</p>
      <Stepper
        label="Adults"
        hint="18 and over"
        value={adults}
        min={1}
        onChange={setAdults}
      />
      <Stepper
        label="Children"
        hint="Age bands confirmed per trip"
        value={children}
        min={0}
        onChange={setChildren}
      />
      <div className="mt-2 flex items-center justify-between rounded-lg bg-[#f6efe7] px-3 py-3 text-sm">
        <span>Total group size</span>
        <span className="font-medium">{travellers} travellers</span>
      </div>
    </div>
  );
}

function Stepper({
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
          aria-label={`Decrease ${label}`}
          className="grid size-8 place-items-center rounded-full border border-stroke"
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          −
        </button>
        <span className="w-4 text-center text-sm">{value}</span>
        <button
          type="button"
          aria-label={`Increase ${label}`}
          className="grid size-8 place-items-center rounded-full border border-stroke"
          onClick={() => onChange(value + 1)}
        >
          +
        </button>
      </span>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string;
}) {
  return (
    <label className="text-sm">
      <span className="text-muted">{label}</span>
      <input
        name={name}
        type={type}
        required
        defaultValue={defaultValue}
        className="mt-2 w-full rounded-lg border border-stroke px-3 py-2 outline-none"
      />
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="text-muted">{label}</span>
      <span className="text-right">{value}</span>
    </div>
  );
}
