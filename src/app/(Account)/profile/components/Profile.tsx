"use client";

import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Container } from "@/components/Container";

export default function Profile() {
  return (
    <div className="pb-20">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Profile" }]} />

      <Container className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-14">
        <aside>
          <h1 className="m-0 font-display text-[40px] font-medium text-ink">
            Profile
          </h1>
          <div className="mt-6 flex flex-col gap-1">
            <Link
              href="/profile"
              className="rounded-md bg-purple-50 px-3 py-2.5 text-left text-base text-purple-500"
            >
              Account
            </Link>
            <Link
              href="/orders"
              className="rounded-md px-3 py-2.5 text-left text-base text-ink hover:bg-marble-100"
            >
              Orders
            </Link>
            <button
              type="button"
              className="rounded-md px-3 py-2.5 text-left text-base text-ink hover:bg-marble-100"
            >
              Addresses
            </button>
            <Link
              href="/wishlist"
              className="rounded-md px-3 py-2.5 text-left text-base text-ink hover:bg-marble-100"
            >
              Wishlist
            </Link>
          </div>
        </aside>

        <section className="rounded-md border border-stroke bg-white p-6 sm:p-8">
          <h2 className="m-0 font-display text-[28px] font-medium text-ink">
            Account details
          </h2>
          <form
            className="mt-6 flex max-w-xl flex-col gap-4"
            onSubmit={(e) => e.preventDefault()}
          >
            <label className="flex flex-col gap-2 text-sm text-muted">
              Full name
              <input
                defaultValue="Ada Okonkwo"
                className="min-h-12 rounded-md border border-stroke bg-marble-50 px-3 text-base text-ink outline-none focus:border-purple-500"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-muted">
              Email
              <input
                defaultValue="ada@email.com"
                className="min-h-12 rounded-md border border-stroke bg-marble-50 px-3 text-base text-ink outline-none focus:border-purple-500"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-muted">
              Phone
              <input
                defaultValue="+234 800 000 0000"
                className="min-h-12 rounded-md border border-stroke bg-marble-50 px-3 text-base text-ink outline-none focus:border-purple-500"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-muted">
              Country
              <input
                defaultValue="Nigeria"
                className="min-h-12 rounded-md border border-stroke bg-marble-50 px-3 text-base text-ink outline-none focus:border-purple-500"
              />
            </label>
            <button
              type="submit"
              className="mt-2 inline-flex min-h-12 w-full max-w-[220px] items-center justify-center rounded-pill bg-purple-500 px-6 text-sm font-semibold text-white"
            >
              Save changes
            </button>
          </form>
        </section>
      </Container>
    </div>
  );
}
