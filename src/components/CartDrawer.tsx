"use client";

import Link from "next/link";
import { formatNGN } from "../data/products";
import { useStore } from "../context/StoreContext";

export function CartDrawer() {
  const {
    cartOpen,
    closeCart,
    cart,
    removeFromCart,
    setQty,
    subtotal,
    delivery,
    tax,
  } = useStore();

  if (!cartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/30"
      role="presentation"
      onClick={closeCart}
    >
      <aside
        className="absolute top-0 right-0 flex h-full w-full max-w-[420px] flex-col bg-white shadow-[0_24px_80px_rgba(16,25,40,0.18)] sm:top-4 sm:right-4 sm:h-[calc(100%-2rem)] sm:rounded-2xl"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-5 pt-5 pb-4 sm:px-6 sm:pt-6">
          <div>
            <p className="m-0 text-[11px] font-semibold uppercase tracking-[1.76px] text-muted-3">
              Your selection
            </p>
            <h2 className="mt-1 font-display text-[32px] font-medium leading-none tracking-[-0.64px] text-ink">
              Shopping bag
            </h2>
          </div>
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-full border border-stroke bg-white"
            onClick={closeCart}
            aria-label="Close"
          >
            <img src="/assets/icon-close.svg" alt="" width={19} height={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 sm:px-6">
          {cart.length === 0 && (
            <p className="m-0 py-6 text-base text-muted">Your bag is empty.</p>
          )}
          {cart.map((line) => (
            <article
              key={line.product.id}
              className="mb-5 flex gap-3 border-b border-stroke pb-5 last:mb-0"
            >
              <img
                src={line.product.image}
                alt=""
                width={88}
                height={88}
                className="h-[88px] w-[88px] rounded-md object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="m-0 text-base font-semibold tracking-[-0.32px] text-ink">
                      {line.product.name}
                    </h3>
                    <p className="m-0 mt-1 text-sm text-muted">
                      {line.product.subtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="shrink-0"
                    aria-label="Remove item"
                    onClick={() => removeFromCart(line.product.id)}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path
                        d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14ZM10 11v6M14 11v6"
                        stroke="#211E1D"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
                <strong className="mt-2 block text-base tracking-[-0.32px]">
                  {formatNGN(line.product.price)}
                </strong>
                <div className="mt-3 inline-flex items-center gap-3 rounded-pill border border-stroke px-2.5 py-1">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty(line.product.id, line.qty - 1)}
                  >
                    <img src="/assets/icon-minus.svg" alt="" width={14} height={24} />
                  </button>
                  <span className="min-w-4 text-center text-sm">{line.qty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty(line.product.id, line.qty + 1)}
                  >
                    <img src="/assets/icon-plus-qty.svg" alt="" width={14} height={24} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="px-5 pt-2 pb-6 sm:px-6">
          <div className="flex flex-col gap-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Subtotal</span>
              <strong className="text-ink">{formatNGN(subtotal)}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Delivery</span>
              <span className="text-ink">{formatNGN(delivery)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Tax (8% of items)</span>
              <span className="text-ink">{formatNGN(tax)}</span>
            </div>
            <p className="m-0 mt-1 text-xs leading-5 text-muted-3">
              Item price + delivery fee + 8% tax on items. Pickup is free.
            </p>
          </div>

          <Link
            href="/checkout"
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-purple-500 px-6 text-sm font-semibold text-white"
            onClick={closeCart}
          >
            Continue to checkout
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
              <path
                d="M3 9h12M10 4.5 14.5 9 10 13.5"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
          <button
            type="button"
            className="mt-4 inline-flex w-full items-center justify-center text-sm font-medium text-ink underline underline-offset-4"
            onClick={closeCart}
          >
            Continue shopping
          </button>
        </div>
      </aside>
    </div>
  );
}
