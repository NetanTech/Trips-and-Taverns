import { Container } from "@/components/Container";

export default function OnMap() {
  return (
    <section className="py-[72px] pb-20 ">
      <Container>
        <p className="section-kicker text-left">On the map</p>
        <h2 className="mt-4 mb-5 font-display text-5xl font-medium leading-[1.1] tracking-[-1.63px] text-ink max-md:text-[32px]">
          Origins, not itineraries.
        </h2>
        <p className="mb-10 max-w-[560px] text-base leading-6 text-ink">
          Every find pins a place. We put hinterlands on the map by naming where
          the work begins.
        </p>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <article>
            <div className="mb-3.5 h-[190px] overflow-hidden bg-[#ddd]">
              <img
                src="/assets/blankets.webp"
                alt="Textiles from Southern Africa"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="mb-3.5 flex items-center gap-1.5">
              <img src="/assets/icon-location.svg" alt="" width={16} height={16} />
              <span className="text-xs uppercase tracking-[1px]">Textiles</span>
            </div>
            <h3 className="mb-2 font-display text-2xl font-medium">
              Sotho communities, Southern Africa
            </h3>
            <p className="m-0 text-sm text-muted">
              Basotho blankets, shawls, throws, and scatters.
            </p>
          </article>
          <article>
            <div className="relative mb-3.5 h-[190px] overflow-hidden bg-[#6B4724]">
              
              <div className="absolute left-4 top-auto bottom-4 right-4 text-white md:left-8 md:top-20 md:bottom-auto md:right-auto">
                <p className="m-0 text-[11px] uppercase tracking-[1.5px]">
                  Essaouira · Morocco
                </p>
                <h4 className="my-1.5 font-display text-[28px] font-medium">
                  Pure argan oil
                </h4>
                <span className="text-sm">
                  From a women&apos;s cooperative. Clean from the source.
                </span>
              </div>
            </div>
            <div className="mb-3.5 flex items-center gap-1.5">
              <img src="/assets/icon-location.svg" alt="" width={16} height={16} />
              <span className="text-xs uppercase tracking-[1px]">Argan oil</span>
            </div>
            <h3 className="mb-2 font-display text-2xl font-medium">
              Essaouira, Morocco
            </h3>
            <p className="m-0 text-sm text-muted">
              Pure argan oil from a women&apos;s cooperative at source.
            </p>
          </article>
        </div>
      </Container>
    </section>
  );
}
