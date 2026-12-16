import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Container } from "@/components/Container";

export default function OurStory() {
  return (
    <div>
      <section className="relative h-[450px] w-full overflow-hidden text-white max-md:h-auto max-md:min-h-[420px]">
        <img
          src="/assets/story-hero.webp"
          alt=""
          className="absolute inset-0 h-full w-full max-w-none object-cover"
          fetchPriority="high"
          decoding="async"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(28,18,18,0.79) 0%, rgba(28,18,18,0) 70%), rgba(0,0,0,0.26)",
          }}
        />
        <Container className="relative z-10 flex h-full items-center max-md:py-[72px]">
          <div className="max-w-[580px]">
            <h1 className="m-0 font-display text-[clamp(42px,5.7vw,82px)] font-medium leading-[1.08] tracking-[-3.266px] text-white max-md:text-[40px] max-md:tracking-[-1.4px]">
              From the roots where it is made.
            </h1>
            <p className="mt-4 text-base leading-6 tracking-[-0.32px] text-white/90">
              Trips & Taverns researches hinterlands for rare artisan goods, and
              connects buyers anywhere in the world to makers and places they
              did not know existed.
            </p>
          </div>
        </Container>
      </section>

      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Our story" }]} />

      <Container className="py-16">
        <h2 className="m-0 max-w-[749px] font-display text-[clamp(32px,4vw,48px)] font-medium leading-[1.15] tracking-[-1.2px] text-ink">
          Provenance first. Women makers. Rare finds with a clear origin.
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          <p className="m-0 text-base leading-6 tracking-[-0.32px] text-ink">
            We began with a simple belief: the things we bring into our lives
            should mean something. Each piece connects back to African roots and
            to the place it is made, largely by women in towns and villages.
          </p>
          <p className="m-0 text-base leading-6 tracking-[-0.32px] text-ink">
            Our edit starts with Basotho textiles from Sotho communities in
            Southern Africa, and pure argan oil from a women&apos;s cooperative
            in Essaouira, Morocco. More rare finds follow.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-stroke pt-10 md:grid-cols-3">
          {[
            {
              n: "01",
              title: "Places on the map",
              text: "We name origins so hinterlands become known, not anonymous.",
            },
            {
              n: "02",
              title: "Women makers",
              text: "Craft and quality first. Empowerment shown through work, not slogans.",
            },
            {
              n: "03",
              title: "Material truth",
              text: "Softness, fibre, and sustainability you can feel, not only read about.",
            },
          ].map((item) => (
            <article
              key={item.n}
              className="border-stroke md:border-r md:pr-6 md:last:border-r-0"
            >
              <span className="text-xs text-muted">{item.n}</span>
              <h3 className="mt-3 font-display text-2xl font-medium text-ink">
                {item.title}
              </h3>
              <p className="mt-2 m-0 text-sm leading-6 text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </Container>

      <section className="grid min-h-0 w-full grid-cols-1 md:min-h-[540px] md:grid-cols-2">
        <div className="flex min-w-0 flex-col justify-center bg-purple-800 p-10 text-white lg:px-[90px] lg:py-[72px]">
          <p className="section-kicker text-left text-[#eee2f0]">
            Delivered worldwide
          </p>
          <h2 className="mt-4 mb-5 max-w-[469px] font-display text-[40px] font-medium leading-[1.15] max-md:text-[32px]">
            Shipped from Lagos to all countries
          </h2>
          <p className="m-0 max-w-[469px] text-[#d8cadb]">
            Orders arrive in 7 to 14 days. Lagos pickup stays available and free.
            Buyers in Nigeria pay in NGN; buyers elsewhere pay in USD.
          </p>
          <Link href="/shop" className="btn btn-outline-light mt-8 w-fit">
            Discover our story
            <img
              src="/assets/icon-arrow-cta.svg"
              alt=""
              width={20}
              height={20}
            />
          </Link>
        </div>
        <div>
          <img
            src="/assets/hero.webp"
            alt=""
            className="h-full min-h-[320px] w-full max-w-none object-cover md:min-h-[540px]"
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>

      <section className="w-full bg-marble-500">
        <Container className="flex flex-wrap items-end justify-between gap-6 py-[67px] max-md:flex-col max-md:items-start max-md:py-12">
          <div>
            <p className="m-0 text-[11px] font-semibold uppercase tracking-[1.76px] text-purple-600">
              @tripsandtaverns
            </p>
            <h2 className="my-2 font-display text-[clamp(32px,4vw,48px)] font-medium text-ink">
              Join the next origin
            </h2>
            <p className="m-0 text-base text-muted-2">
              New finds, maker notes, and the next place we put on the map.
            </p>
          </div>
          <a
            className="btn btn-outline-dark"
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src="/assets/icon-instagram.svg"
              alt=""
              width={20}
              height={20}
            />
            View on Instagram
          </a>
        </Container>
      </section>
    </div>
  );
}
