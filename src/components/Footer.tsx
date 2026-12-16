import Link from "next/link";

function Label({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-2 opacity-40">
      <img src="/assets/dot-2.svg" alt="" width={8} height={8} />
      <span className="text-[10px] leading-[18px] tracking-[-0.2px] text-marble-500 uppercase">
        {children}
      </span>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="w-full bg-purple-900 text-white">
      <div className="container-page py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,2.1fr)] lg:gap-16 xl:gap-24">
          {/* Left column */}
          <div className="flex min-w-0 flex-col">
            <div className="flex items-center gap-2 opacity-40">
              <img src="/assets/dot.svg" alt="" width={10} height={10} />
              <span className="text-[10px] leading-[18px] tracking-[-0.2px] text-marble-500 uppercase">
                EXPLORE
              </span>
            </div>
            <div className="mt-6 flex flex-col gap-1 font-display text-[clamp(24px,2.2vw,32px)] font-medium leading-[1.15] tracking-[-0.64px]">
              <Link href="/collections/blankets">Blankets</Link>
              <Link href="/collections/shawls">Shawls</Link>
              <Link href="/collections/throws">Throws</Link>
              <Link href="/collections/scatters">Scatters</Link>
            </div>

            <div className="mt-14">
              <Label>ABOUT US</Label>
              <div className="mt-6 flex flex-col gap-1.5 text-base leading-6 tracking-[-0.32px] text-marble-400">
                <Link href="/our-story">Our story</Link>
                <Link href="/contact">Contact</Link>
                <Link href="/shipping">Shipping & returns</Link>
              </div>
            </div>

            <p className="mt-auto pt-16 m-0 text-base leading-6 tracking-[-0.32px] text-marble-600 opacity-40">
              © 2026 Trips & Taverns
            </p>
          </div>

          {/* Right block */}
          <div className="flex min-w-0 flex-col">
            <div className="h-px w-full bg-purple-50/80" />

            <div className="mt-10 flex flex-col gap-10 lg:mt-12 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src="/assets/logo-mark.png"
                  alt=""
                  width={50}
                  height={50}
                  className="h-[50px] w-[50px] shrink-0 object-contain"
                />
                <p className="m-0 font-display text-[21px] leading-[31.5px] font-bold whitespace-nowrap">
                  Trips <em className="italic">&</em> Taverns
                </p>
              </div>

              <div className="min-w-0">
                <Label>CONTACT US</Label>
                <div className="mt-6 flex flex-col gap-1 text-sm leading-[1.4] text-marble-400">
                  <p className="m-0">+1 980 971-24-19</p>
                  <p className="m-0">Tripsandtaverns.com</p>
                </div>
              </div>

              <div className="grid shrink-0 grid-cols-2 gap-2">
                <img src="/assets/social-1.svg" alt="Facebook" width={40} height={40} />
                <img src="/assets/social-2.svg" alt="Instagram" width={40} height={40} />
                <img src="/assets/social-3.svg" alt="Telegram" width={40} height={40} />
                <img src="/assets/social-4.svg" alt="WhatsApp" width={40} height={40} />
              </div>
            </div>

            <div className="mt-auto flex w-full items-end justify-between pt-16">
              <Link
                href="/privacy"
                className="text-base leading-6 tracking-[-0.32px] text-marble-600 opacity-40"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="text-base leading-6 tracking-[-0.32px] text-marble-600 opacity-25"
              >
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
