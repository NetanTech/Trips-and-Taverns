export default function Makers() {
  return (
    <section className="grid min-h-0 w-full grid-cols-1 md:min-h-[340px] md:grid-cols-2">
      <div>
        <img
          src="/assets/argan.webp"
          alt="Women makers"
          className="h-full max-h-[320px] w-full max-w-none object-cover md:max-h-[540px]"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="flex min-w-0 flex-col justify-center bg-[#F6EFE7] p-10 lg:p-[72px]">
        <p className="section-kicker text-left">The makers</p>
        <h2 className="mt-4 mb-5 max-w-[520px] font-display text-[40px] font-medium leading-[1.15] text-ink max-md:text-[32px]">
          Women and communities behind the work.
        </h2>
        <p className="m-0 max-w-[520px] text-base leading-6 text-ink">
          Hiring makers and naming their places is the point. Dignity through
          craft and quality, not charity language. Where a name cannot be
          shared, we still honour the cooperative and the town.
        </p>
      </div>
    </section>
  );
}
