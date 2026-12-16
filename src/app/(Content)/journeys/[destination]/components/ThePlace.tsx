import { Container } from "@/components/Container";
import type { Destination } from "@/data/journeys";

export default function ThePlace({ place }: { place: Destination }) {
  return (
    <Container className="py-16 md:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="section-kicker">The place</p>
          <h2 className="m-0 mt-4 max-w-[460px] font-display text-[clamp(32px,4vw,48px)] leading-[1.1] font-medium tracking-[-1px]">
            {place.placeTitle}
          </h2>
          <p className="m-0 mt-4 max-w-[460px] text-base leading-7 text-muted">
            {place.placeBody}
          </p>
          <dl className="mt-8 grid grid-cols-3 gap-4">
            {place.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-[11px] tracking-[0.4px] text-muted uppercase">
                  {fact.label}
                </dt>
                <dd className="m-0 mt-1 text-sm font-medium text-ink">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <img
          src={place.placeImage}
          alt=""
          className="aspect-[4/3] w-full rounded-2xl object-cover"
        />
      </div>
    </Container>
  );
}
