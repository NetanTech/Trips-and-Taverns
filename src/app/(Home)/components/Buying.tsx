import { Container } from "@/components/Container";

const steps = [
  {
    icon: "/assets/icon-box-tick.svg",
    n: "01",
    title: "Item price",
    text: "NGN in Nigeria. USD everywhere else.",
  },
  {
    icon: "/assets/icon-truck.svg",
    n: "02",
    title: "Delivery or pickup",
    text: "Worldwide in 7-14 days, or free Lagos pickup.",
  },
  {
    icon: "/assets/icon-receipt.svg",
    n: "03",
    title: "Tax, then total",
    text: "8% on items only. One clear total before you pay.",
  },
  {
    icon: "/assets/icon-shield.svg",
    n: "04",
    title: "Not mass market",
    text: "Not sold on Amazon or Jumia. Curated finds only.",
  },
];

export default function Buying() {
  return (
    <section className="px-0 py-14 pb-20 text-center">
      <Container>
        <p className="section-kicker">How buying works</p>
        <h2 className="mx-auto mt-4 mb-10 font-display text-[40px] font-medium text-ink max-md:text-[32px]">
          Clear totals. Worldwide reach.
        </h2>
        <div className="grid grid-cols-1 gap-10 text-left sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <article key={step.n} className="flex flex-col gap-3">
              <img
                src={step.icon}
                alt=""
                width={24}
                height={24}
                className="max-w-none"
              />
              <span className="text-xs text-muted">{step.n}</span>
              <h3 className="m-0 font-display text-[22px] font-medium">
                {step.title}
              </h3>
              <p className="m-0 text-sm leading-[1.4] text-muted">{step.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
