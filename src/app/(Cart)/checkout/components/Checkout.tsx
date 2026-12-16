"use client";

import { useEffect } from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Container } from "@/components/Container";
import { formatNGN } from "@/data/products";
import { useStore } from "@/context/StoreContext";

export default function Checkout() {
  const { cart, subtotal, delivery, tax, closeCart } = useStore();

  useEffect(() => {
    closeCart();
  }, [closeCart]);

  return (
    <div className="pb-20">
      <Breadcrumb
        items={[
          { label: "Home", to: "/" },
          { label: "Shopping Cart" },
          { label: "Checkout" },
        ]}
      />

      <Container className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
        <div>
          <p className="section-kicker text-left">Checkout</p>
          <h1 className="mt-3 font-display text-[clamp(32px,4vw,48px)] font-medium leading-[1.1] tracking-[-1.2px] text-ink">
            How would you like to continue?
          </h1>
          <p className="mt-3 max-w-lg text-base leading-6 text-muted">
            Get started with a quick and secure checkout experience.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              className="rounded-md border border-purple-500 bg-purple-50 px-4 py-4 text-left"
            >
              <strong className="block text-base text-ink">
                Delivery worldwide
              </strong>
              <span className="text-sm text-muted">Arrives in 7 to 14 days</span>
            </button>
            <button
              type="button"
              className="rounded-md border border-stroke bg-white px-4 py-4 text-left"
            >
              <strong className="block text-base text-ink">Lagos pickup</strong>
              <span className="text-sm text-muted">Free · ready in 8 days</span>
            </button>
          </div>

          <form
            className="mt-8 flex flex-col gap-4"
            onSubmit={(e) => e.preventDefault()}
          >
            <label className="flex flex-col gap-2 text-sm text-muted">
              Full name
              <input
                placeholder="Name on the order"
                className="min-h-12 rounded-md border border-stroke bg-white px-3 text-base text-ink outline-none focus:border-purple-500"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-muted">
              Email
              <input
                type="email"
                placeholder="you@email.com"
                className="min-h-12 rounded-md border border-stroke bg-white px-3 text-base text-ink outline-none focus:border-purple-500"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-muted">
              Address / pickup notes
              <textarea
                rows={4}
                placeholder="Delivery address or pickup preference"
                className="rounded-md border border-stroke bg-white px-3 py-3 text-base text-ink outline-none focus:border-purple-500"
              />
            </label>
            <button
              type="submit"
              className="mt-2 inline-flex min-h-14 w-full max-w-md items-center justify-center rounded-pill bg-purple-500 px-6 text-base font-medium text-white"
            >
              Pay {formatNGN(subtotal + delivery + tax)}
            </button>
          </form>
        </div>

        <aside className="h-fit rounded-md border border-stroke bg-white p-6">
          <h2 className="m-0 font-display text-[28px] font-medium text-ink">
            Order summary
          </h2>
          <div className="mt-6 flex flex-col gap-4">
            {cart.map((line) => (
              <div key={line.product.id} className="flex gap-3">
                <img
                  src={line.product.image}
                  alt=""
                  width={72}
                  height={88}
                  className="h-[88px] w-[72px] rounded-sm object-cover"
                />
                <div>
                  <strong className="block text-sm text-ink">
                    {line.product.name}
                  </strong>
                  <p className="m-0 mt-1 text-sm text-muted">
                    Qty {line.qty} · {formatNGN(line.product.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-3 border-t border-stroke pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Subtotal</span>
              <strong>{formatNGN(subtotal)}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Delivery</span>
              <span>{formatNGN(delivery)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Tax (8%)</span>
              <span>{formatNGN(tax)}</span>
            </div>
            <div className="flex justify-between border-t border-stroke pt-3 text-base">
              <span className="font-semibold">Total</span>
              <strong>{formatNGN(subtotal + delivery + tax)}</strong>
            </div>
          </div>
        </aside>
      </Container>
    </div>
  );
}
