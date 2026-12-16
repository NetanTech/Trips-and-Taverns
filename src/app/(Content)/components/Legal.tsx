"use client";

import { usePathname } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Container } from "@/components/Container";

const copy: Record<
  string,
  { title: string; sections: { h: string; p: string }[] }
> = {
  "/terms": {
    title: "Terms",
    sections: [
      {
        h: "Agreement",
        p: "By placing an order with Trips & Taverns you agree to these terms for purchase, delivery, pickup, and returns.",
      },
      {
        h: "Orders and payment",
        p: "Prices are shown in NGN for Nigeria and USD elsewhere. Tax is 8% on item subtotal. Delivery fees are shown at checkout. Lagos pickup is free.",
      },
      {
        h: "Fulfilment",
        p: "Orders ship from Lagos and arrive worldwide in 7 to 14 days after payment and address confirmation. Pickup is ready 8 days after payment.",
      },
    ],
  },
  "/privacy": {
    title: "Privacy",
    sections: [
      {
        h: "What we collect",
        p: "We collect contact, shipping, and payment details needed to fulfil your order and answer product questions.",
      },
      {
        h: "How we use it",
        p: "Data is used for checkout, delivery, pickup coordination, and optional origin updates you subscribe to.",
      },
      {
        h: "Your choices",
        p: "You can request access, correction, or deletion of your account details by writing to hello@tripsandtaverns.com.",
      },
    ],
  },
  "/shipping": {
    title: "Shipping & returns",
    sections: [
      {
        h: "Delivery",
        p: "We deliver worldwide from Lagos in 7 to 14 days. Delivery fees are set at checkout and are not taxed.",
      },
      {
        h: "Lagos pickup",
        p: "Collect from D59, Land Bridge Avenue, VI, Lagos, Monday to Friday, 8am to 5pm, from 8 days after payment.",
      },
      {
        h: "Returns",
        p: "Contact us within 7 days of delivery for eligible returns on unused pieces in original condition.",
      },
    ],
  },
};

export default function Legal() {
  const pathname = usePathname();
  const page = copy[pathname] ?? copy["/terms"];

  return (
    <div className="pb-20">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: page.title }]} />
      <Container className="mt-8 max-w-3xl">
        <h1 className="m-0 font-display text-[clamp(36px,4vw,52px)] font-medium tracking-[-1.4px] text-ink">
          {page.title}
        </h1>
        {page.sections.map((s) => (
          <section key={s.h} className="mt-8">
            <h2 className="m-0 font-display text-2xl font-medium text-ink">
              {s.h}
            </h2>
            <p className="mt-3 m-0 text-base leading-7 text-muted">{s.p}</p>
          </section>
        ))}
      </Container>
    </div>
  );
}
