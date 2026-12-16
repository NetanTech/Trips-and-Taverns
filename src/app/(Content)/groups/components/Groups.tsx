"use client";

import { useState } from "react";
import { Container } from "@/components/Container";

export default function Groups() {
  const [sent, setSent] = useState(false);

  return (
    <div className="bg-marble-100">
      <section className="bg-purple-700 text-white">
        <Container className="py-16 md:py-24">
          <p className="m-0 text-[11px] font-semibold uppercase tracking-[1.76px] text-white/70">
            Groups and MICE
          </p>
          <h1 className="m-0 mt-4 max-w-[760px] font-display text-[clamp(40px,5vw,64px)] leading-[1.05] font-medium tracking-[-1.4px]">
            Travelling as a company, association or large group?
          </h1>
          <p className="m-0 mt-4 max-w-[520px] text-base leading-6 text-white/80">
            We arrange bespoke itineraries, conference add-ons and retreats
            with the same local partners behind the shop.
          </p>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        <div className="max-w-[640px] rounded-2xl border border-stroke bg-white px-6 py-8 md:px-8">
          {sent ? (
            <div>
              <h2 className="m-0 font-display text-3xl font-medium">
                Enquiry received
              </h2>
              <p className="m-0 mt-3 text-sm leading-6 text-muted">
                We will reply with dates, group size and a first route. Nothing
                is booked until you confirm.
              </p>
            </div>
          ) : (
            <form
              className="flex flex-col gap-4"
              onSubmit={(event) => {
                event.preventDefault();
                setSent(true);
              }}
            >
              <h2 className="m-0 font-display text-3xl font-medium">
                Set up a group enquiry
              </h2>
              <Field label="Name" name="name" />
              <Field label="Work email" name="email" type="email" />
              <Field label="Organisation" name="organisation" />
              <Field label="Group size" name="size" />
              <label className="flex flex-col gap-1.5 text-sm">
                <span className="text-muted">What are you planning?</span>
                <textarea
                  name="note"
                  required
                  rows={4}
                  className="rounded-lg border border-stroke px-3 py-2 outline-none focus:border-purple-500"
                />
              </label>
              <button
                type="submit"
                className="mt-2 inline-flex min-h-12 items-center justify-center rounded-pill bg-purple-500 px-6 text-white"
              >
                Send enquiry
              </button>
            </form>
          )}
        </div>
      </Container>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
}: {
  label: string;
  name: string;
  type?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="text-muted">{label}</span>
      <input
        name={name}
        type={type}
        required
        className="min-h-11 rounded-lg border border-stroke px-3 outline-none focus:border-purple-500"
      />
    </label>
  );
}
