import Link from "next/link";
import { IconArrowRight } from "@/components/Icons";

export default function Material() {
  return (
    <section className="mt-10 grid min-h-0 w-full grid-cols-1 md:min-h-[650px] md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div>
        <img
          src="/assets/textile-close.webp"
          alt="Close view of richly coloured textile"
          className="h-full min-h-[320px] w-full max-w-none object-cover md:min-h-[650px]"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="flex min-w-0 flex-col justify-center gap-6 bg-purple-500 p-10 text-white lg:px-[93px] lg:py-[72px]">
        <h2 className="m-0 max-w-[420px] font-display text-[clamp(36px,4vw,48px)] font-medium leading-[1.15] max-md:text-[32px]">
          Textiles that hold memory
        </h2>
        <p className="m-0 max-w-[420px] text-base leading-6 text-[#d8cadb]">
          From symbolic motifs to the warmth of a generous weave, every Trips
          &amp; Taverns piece is selected for the story it carries and the life
          it will join.
        </p>
        <Link href="/our-story" className="btn btn-outline-light w-fit">
          Discover our story
          <IconArrowRight size={18} color="#fff" />
        </Link>
      </div>
    </section>
  );
}
