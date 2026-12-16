import { Container } from "@/components/Container";
import type { Destination } from "@/data/journeys";

export default function TheMakers({ place }: { place: Destination }) {
  return (
    <Container className="pb-16 md:pb-20">
      <div className="grid items-center gap-0 overflow-hidden rounded-2xl bg-[#f6efe7] lg:grid-cols-2">
        <img
          src={place.makersImage}
          alt=""
          className="aspect-[4/3] h-full w-full object-cover"
        />
        <div className="px-6 py-10 md:px-12 md:py-14">
          <p className="section-kicker">The makers</p>
          <h2 className="m-0 mt-4 font-display text-[clamp(32px,3.5vw,44px)] leading-[1.1] font-medium tracking-[-0.8px]">
            {place.makersTitle}
          </h2>
          <p className="m-0 mt-4 max-w-[420px] text-base leading-7 text-muted">
            {place.makersBody}
          </p>
        </div>
      </div>
    </Container>
  );
}
