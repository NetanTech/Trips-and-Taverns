"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "../context/StoreContext";
import {
  IconBag,
  IconClose,
  IconHeart,
  IconMenu,
  IconSearch,
  IconUser,
} from "./Icons";
import { NavLink } from "./NavLink";
import { cn } from "@/lib/cn";

const accountLinks = [
  { href: "/profile", label: "Profile" },
  { href: "/orders", label: "Orders" },
  { href: "/contact", label: "Help center" },
  { href: "/", label: "Logout" },
];

const primaryNav = [
  ["/shop", "Shop"],
  ["/journeys", "Journeys"],
  ["/collections", "Collections"],
  ["/groups", "Groups and MICE"],
  ["/our-story", "Our story"],
  ["/contact", "Contact"],
] as const;

export function Header() {
  const { openCart, cartCount } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setMenuOpen(false);
    setAccountOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!accountOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!accountRef.current?.contains(e.target as Node)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [accountOpen]);

  return (
    <header className="sticky top-0 z-50 w-full bg-marble-100">
      <div
        className="w-full overflow-hidden bg-purple-700 py-3 text-white max-md:min-h-10 max-md:py-2.5"
        aria-label="Promotions"
      >
        <div className="container-page flex flex-wrap items-center justify-between gap-4 max-md:relative max-md:block max-md:h-5 max-md:overflow-hidden">
          <p className="m-0 text-xs leading-5 tracking-[-0.24px] uppercase whitespace-nowrap max-md:absolute max-md:inset-0 max-md:w-full max-md:animate-[announce_10s_infinite] max-md:overflow-hidden max-md:text-center max-md:text-ellipsis">
            Delivered worldwide in 7 to 14 days · Lagos pickup available
          </p>
          <p className="m-0 text-xs leading-5 tracking-[-0.24px] uppercase whitespace-nowrap max-md:absolute max-md:inset-0 max-md:w-full max-md:animate-[announce_10s_infinite] max-md:overflow-hidden max-md:text-center max-md:text-ellipsis max-md:[animation-delay:5s]">
            Rare finds from hinterlands · Made by women
          </p>
        </div>
      </div>

      <div className="w-full bg-[#F9F6F3] py-4 max-md:py-3">
        <div className="container-page flex min-w-0 items-center justify-between gap-3 md:gap-6">
          <button
            className="menu-btn order-0 size-10 shrink-0 items-center justify-center rounded-full border border-stroke bg-white"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <IconClose /> : <IconMenu />}
          </button>

          <Link
            href="/"
            className="flex min-w-0 shrink-0 items-center gap-2.5 max-lg:order-1 max-lg:flex-1 max-lg:justify-center"
            aria-label="Trips & Taverns home"
          >
            <img
              src="/assets/logo-mark.png"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 shrink-0 object-contain"
            />
            <span className="font-display text-[clamp(18px,2vw,22px)] font-bold leading-none tracking-[-0.3px] text-ink max-[380px]:hidden">
              Trips <em className="italic">&</em> Taverns
            </span>
          </Link>

          <nav
            className="mx-2 hidden min-w-0 flex-1 items-center justify-center gap-3 xl:gap-6 lg:flex"
            aria-label="Primary"
          >
            {primaryNav.map(([href, label]) => (
              <NavLink
                key={`${href}-${label}`}
                href={href}
                className="whitespace-nowrap text-sm leading-5 tracking-[-0.2px] text-ink-2 xl:text-base xl:leading-6 xl:tracking-[-0.32px]"
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="relative flex shrink-0 items-center gap-2 max-lg:order-2">
            <button
              className="hidden size-10 p-[4px] items-center justify-center rounded-full border border-stroke bg-white md:inline-flex"
              type="button"
              aria-label="Search"
            >
              <IconSearch />
            </button>
            <Link
              className="inline-flex size-10 p-[4px] items-center justify-center rounded-full border border-stroke bg-white"
              href="/wishlist"
              aria-label="Wishlist"
            >
              <IconHeart />
            </Link>
            <button
              className="relative inline-flex h-10 items-center gap-2 rounded-pill border border-stroke bg-white px-3 max-md:size-10 max-md:justify-center max-md:px-0"
              type="button"
              onClick={openCart}
              aria-label="Open shopping bag"
            >
              <IconBag />
              <span className="text-base leading-6 tracking-[-0.32px] text-ink-3 max-md:hidden">
                Bag
              </span>
              <span className="grid size-5 min-w-5 place-items-center rounded-full bg-purple-600 text-[11px] font-bold leading-none text-white max-md:absolute max-md:-top-0.5 max-md:-right-0.5 max-md:size-[18px] max-md:min-w-[18px] max-md:text-[10px]">
                {cartCount}
              </span>
            </button>

            <div className="relative hidden md:block" ref={accountRef}>
              <button
                className={cn(
                  "inline-flex size-10 items-center justify-center rounded-full border border-stroke bg-white",
                  accountOpen && "border-purple-500",
                )}
                type="button"
                aria-label="Account"
                aria-expanded={accountOpen}
                aria-haspopup="menu"
                onClick={() => setAccountOpen((open) => !open)}
              >
                <IconUser />
              </button>

              {accountOpen && (
                <div
                  role="menu"
                  className="absolute top-[calc(100%+10px)] right-0 z-50 w-[200px] bg-white px-5 py-4 shadow-[0_12px_40px_rgba(16,25,40,0.12)]"
                >
                  <p className="m-0 text-base font-bold text-ink">Account</p>
                  <div className="mt-3 flex flex-col gap-3">
                    {accountLinks.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        role="menuitem"
                        className="text-sm leading-5 text-muted hover:text-ink"
                        onClick={() => setAccountOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "pointer-events-none fixed inset-0 z-[60] hidden max-lg:block",
          menuOpen && "pointer-events-auto",
        )}
        id="mobile-nav"
        hidden={!menuOpen}
      >
        <button
          className={cn(
            "absolute inset-0 border-0 bg-[rgba(33,30,29,0.35)] p-0 opacity-0 transition-opacity",
            menuOpen && "opacity-100",
          )}
          type="button"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        />
        <nav
          className={cn(
            "absolute top-0 left-0 flex h-full w-[min(320px,86vw)] -translate-x-[105%] flex-col gap-6 bg-marble-50 p-5 pb-8 shadow-[8px_0_32px_rgba(16,25,40,0.12)] transition-transform duration-200",
            menuOpen && "translate-x-0",
          )}
          aria-label="Mobile"
        >
          <div className="flex items-center justify-between">
            <p className="m-0 font-display text-[28px] font-medium tracking-[-0.56px]">
              Menu
            </p>
            <button
              className="inline-flex size-10 items-center justify-center rounded-full border border-stroke bg-white"
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <IconClose />
            </button>
          </div>
          <div className="flex flex-col gap-1">
            {[
              ...primaryNav,
              ["/profile", "Profile"],
              ["/wishlist", "Wishlist"],
            ].map(([href, label]) => (
              <NavLink
                key={`${href}-${label}`}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-stroke py-3.5 text-lg leading-7 tracking-[-0.36px] text-ink"
              >
                {label}
              </NavLink>
            ))}
          </div>
          <button
            className="mt-auto inline-flex min-h-12 items-center justify-center gap-2.5 rounded-pill border border-stroke bg-white px-5 text-[15px] text-ink"
            type="button"
          >
            <IconSearch size={20} />
            Search pieces
          </button>
        </nav>
      </div>
    </header>
  );
}
