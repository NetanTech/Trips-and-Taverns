export default function ArganSplit() {
  return (
    <section className="grid min-h-0 w-full grid-cols-1 md:min-h-[540px] md:grid-cols-2">
      <div className="flex min-w-0 flex-col justify-center bg-purple-800 p-10 text-white lg:px-[90px] lg:py-[72px]">
        <p className="section-kicker text-left text-[#eee2f0]">Pure argan oil</p>
        <h2 className="mt-4 mb-5 max-w-[520px] font-display text-[40px] font-medium leading-[1.15] max-md:text-[32px]">
          From Essaouira, clean from the source.
        </h2>
        <p className="m-0 max-w-[520px] text-[#d8cadb]">
          Made by a women&apos;s cooperative in Essaouira, Morocco. Pure, rare,
          and rooted where it is made. More rare finds follow later.
        </p>
      </div>
      <div className="relative bg-[#6B4724]">
        
        <p className="absolute inset-0 m-0 grid place-items-center p-10 text-center font-display text-[28px] leading-[1.3] text-white">
          From the roots where it is made.
        </p>
      </div>
    </section>
  );
}
