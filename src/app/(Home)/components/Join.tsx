import { Container } from "@/components/Container";

export default function Join() {
  return (
    <section className="w-full bg-marble-500">
      <Container className="flex flex-wrap items-end justify-between gap-6 py-[67px] max-md:flex-col max-md:items-start max-md:py-12">
        <div>
          <p className="m-0 text-[11px] font-semibold uppercase tracking-[1.76px] text-purple-600">
            @tripsandtaverns
          </p>
          <h2 className="my-2 font-display text-[clamp(32px,4vw,48px)] font-medium text-ink">
            Follow the journey
          </h2>
          <p className="m-0 text-base text-muted-2">
            New pieces, styling notes, and stories from the road.
          </p>
        </div>
        <a
          href="https://instagram.com"
          className="btn btn-outline-dark"
          target="_blank"
          rel="noreferrer"
        >
          <img src="/assets/icon-instagram.svg" alt="" width={18} height={18} />
          View on Instagram
        </a>
      </Container>
    </section>
  );
}
