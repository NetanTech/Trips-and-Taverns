"use client";

import { useState } from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Container } from "@/components/Container";
import { cn } from "@/lib/cn";

const faqs = [
  {
    q: "Material & care",
    a: "Woven wool blend. Air regularly, spot clean gently, and dry clean when needed. Store folded in a cool, dry place.",
  },
  {
    q: "Authenticity & origin",
    a: "Every piece is researched at source. We name communities and cooperatives whenever we can, and never invent provenance.",
  },
  {
    q: "Delivery & returns",
    a: "Orders arrive worldwide in 7 to 14 days from Lagos. Pickup is free. Contact us within 7 days for eligible returns.",
  },
];

const contacts = [
  {
    title: "Email",
    text: "hello@tripsandtaverns.com",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect
          x="3"
          y="5"
          width="18"
          height="14"
          rx="2"
          stroke="#211E1D"
          strokeWidth="1.5"
        />
        <path
          d="m4 7 8 6 8-6"
          stroke="#211E1D"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "WhatsApp",
    text: "Chat with our team",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M5 18.5V8.8A3.8 3.8 0 0 1 8.8 5h6.4A3.8 3.8 0 0 1 19 8.8v4.4A3.8 3.8 0 0 1 15.2 17H9l-4 2.5Z"
          stroke="#211E1D"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Fulfilment",
    text: "Ships from Lagos · Pickup available",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z"
          stroke="#211E1D"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="10" r="2.5" stroke="#211E1D" strokeWidth="1.5" />
      </svg>
    ),
  },
];

function Chevron({ open }: { open: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-stroke bg-white transition-transform",
        open && "rotate-180",
      )}
      aria-hidden
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M4 6.5 8 10.5 12 6.5"
          stroke="#211E1D"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function Contact() {
  const [open, setOpen] = useState(0);
  const [message, setMessage] = useState("");

  return (
    <div className="pb-24">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Contact" }]} />

      <Container className="mt-6 grid grid-cols-1 items-start gap-12 lg:mt-10 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        <div>
          <h1 className="m-0 font-display text-[clamp(40px,5vw,64px)] font-medium leading-[1.05] tracking-[-1.8px] text-ink">
            We&apos;re here to help.
          </h1>
          <p className="mt-5 max-w-[420px] text-base leading-6 tracking-[-0.32px] text-muted">
            Questions about a piece, an order, or choosing a meaningful gift?
            Send a note and we&apos;ll respond personally.
          </p>

          <div className="mt-10">
            {contacts.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 border-b border-stroke py-5 first:pt-0 last:border-b-0"
              >
                <span className="mt-0.5 inline-flex shrink-0">{item.icon}</span>
                <div>
                  <strong className="block text-base font-semibold text-ink">
                    {item.title}
                  </strong>
                  <span className="mt-1 block text-sm leading-5 text-muted">
                    {item.text}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <form
          className="rounded-[16px] bg-white p-6 shadow-[0_12px_40px_rgba(16,25,40,0.08)] sm:p-8"
          onSubmit={(e) => e.preventDefault()}
        >
          <h2 className="m-0 text-center font-display text-[28px] font-medium tracking-[-0.56px] text-ink sm:text-[32px]">
            Send us a message
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm text-ink">
              Full Name
              <input
                type="text"
                placeholder="John Doe"
                className="min-h-12 rounded-[10px] border border-stroke bg-white px-3.5 text-base text-ink outline-none placeholder:text-muted-3 focus:border-purple-500"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-ink">
              Email
              <input
                type="email"
                placeholder="Example@gmail.com"
                className="min-h-12 rounded-[10px] border border-stroke bg-white px-3.5 text-base text-ink outline-none placeholder:text-muted-3 focus:border-purple-500"
              />
            </label>
          </div>

          <label className="mt-4 flex flex-col gap-2 text-sm text-ink">
            Phone Number
            <input
              type="tel"
              placeholder="e.g 09037364772"
              className="min-h-12 rounded-[10px] border border-stroke bg-white px-3.5 text-base text-ink outline-none placeholder:text-muted-3 focus:border-purple-500"
            />
          </label>

          <label className="mt-4 flex flex-col gap-2 text-sm text-ink">
            Message
            <div className="relative">
              <textarea
                rows={5}
                maxLength={100}
                placeholder="Text area placeholder default"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full resize-none rounded-[10px] border border-stroke bg-white px-3.5 py-3 pb-8 text-base text-ink outline-none placeholder:text-muted-3 focus:border-purple-500"
              />
              <span className="pointer-events-none absolute right-3.5 bottom-3 text-xs text-muted-3">
                {message.length}/100
              </span>
            </div>
          </label>

          <button
            type="submit"
            className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-[12px] bg-purple-500 px-6 text-base font-medium text-white"
          >
            Send message
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden
            >
              <path
                d="M3 9h12M10 4.5 14.5 9 10 13.5"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </form>
      </Container>

      <Container className="mt-20 md:mt-28">
        <h2 className="m-0 font-display text-[clamp(32px,4vw,48px)] font-medium tracking-[-1.2px] text-ink">
          Before you ask
        </h2>
        <div className="mt-8 flex flex-col gap-4">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <button
                key={item.q}
                type="button"
                className="w-full rounded-[14px] bg-white px-5 py-5 text-left shadow-[0_4px_24px_rgba(16,25,40,0.04)] sm:px-6"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-lg font-semibold tracking-[-0.36px] text-ink">
                    {item.q}
                  </span>
                  <Chevron open={isOpen} />
                </div>
                {isOpen && (
                  <p className="mt-3 mb-0 max-w-3xl text-sm leading-6 text-muted sm:text-base">
                    {item.a}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
