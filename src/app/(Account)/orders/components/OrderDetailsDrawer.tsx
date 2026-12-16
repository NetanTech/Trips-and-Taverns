"use client";

import { useEffect } from "react";
import { cn } from "@/lib/cn";

export type OrderStatus = "Completed" | "Delivering" | "Cancelled";

export type OrderLineItem = {
  name: string;
  subtitle: string;
  price: string;
  image: string;
  qty?: number;
};

export type OrderDetail = {
  id: string;
  status: OrderStatus;
  placedAt: string;
  items: OrderLineItem[];
  subtotal: string;
  tax: string;
  delivery: string;
  total: string;
  paymentMethod: string;
  deliveryMethod: string;
  deliveryAddress: string;
  estimatedTime: string;
  timeline: {
    label: string;
    at: string;
    done: boolean;
  }[];
};

const statusStyles: Record<OrderStatus, string> = {
  Completed: "bg-[#e7f6ec] text-[#1f7a3f]",
  Delivering: "bg-[#fff3e0] text-[#c26a00]",
  Cancelled: "bg-[#fde8e8] text-[#c0392b]",
};

type Props = {
  order: OrderDetail | null;
  onClose: () => void;
};

export function OrderDetailsDrawer({ order, onClose }: Props) {
  useEffect(() => {
    if (!order) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [order, onClose]);

  if (!order) return null;

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/35"
      role="presentation"
      onClick={onClose}
    >
      <aside
        className="absolute inset-y-0 right-0 flex h-full w-full max-w-[440px] flex-col bg-white shadow-[-8px_0_40px_rgba(16,25,40,0.16)]"
        role="dialog"
        aria-modal="true"
        aria-label="Order details"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-stroke px-5 py-4 sm:px-6">
          <h2 className="m-0 text-lg font-semibold tracking-[-0.36px] text-ink">
            Order details
          </h2>
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-full border border-stroke bg-white"
            onClick={onClose}
            aria-label="Close"
          >
            <img src="/assets/icon-close.svg" alt="" width={19} height={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          <div className="rounded-xl bg-[#f7f1e8] px-4 py-4">
            <div className="flex items-start justify-between gap-3">
              <p className="m-0 text-base font-semibold tracking-[-0.32px] text-ink">
                #{order.id}
              </p>
              <div className="text-right">
                <span
                  className={cn(
                    "inline-flex rounded-pill px-3 py-1 text-sm font-medium",
                    statusStyles[order.status],
                  )}
                >
                  {order.status}
                </span>
                <p className="m-0 mt-2 text-xs text-muted">{order.placedAt}</p>
              </div>
            </div>
          </div>

          <section className="mt-7">
            <h3 className="m-0 text-[11px] font-semibold tracking-[1.4px] text-muted-3 uppercase">
              Status timeline
            </h3>
            <ol className="mt-5 grid grid-cols-3 gap-2">
              {order.timeline.map((step, i) => {
                const nextDone = order.timeline[i + 1]?.done;
                return (
                  <li key={step.label} className="relative min-w-0">
                    {i < order.timeline.length - 1 && (
                      <span
                        className={cn(
                          "absolute top-[15px] left-[calc(50%+18px)] h-0.5 w-[calc(100%-12px)]",
                          step.done && nextDone
                            ? "bg-purple-500"
                            : step.done
                              ? "bg-purple-500/35"
                              : "bg-stroke",
                        )}
                        aria-hidden
                      />
                    )}
                    <div className="relative z-[1] flex flex-col items-center text-center">
                      <span
                        className={cn(
                          "grid size-8 place-items-center rounded-full text-sm font-semibold",
                          step.done
                            ? "bg-purple-500 text-white"
                            : "border-2 border-purple-500 bg-white text-purple-500",
                        )}
                      >
                        {i + 1}
                      </span>
                      <p className="m-0 mt-3 text-sm font-medium text-ink">
                        {step.label}
                      </p>
                      <p className="m-0 mt-1 text-[11px] leading-4 text-muted">
                        {step.at}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          <section className="mt-8">
            <h3 className="m-0 text-[11px] font-semibold tracking-[1.4px] text-muted-3 uppercase">
              Items ordered
            </h3>
            <ul className="m-0 mt-4 list-none space-y-4 p-0">
              {order.items.map((item) => (
                <li
                  key={`${item.name}-${item.qty ?? 1}`}
                  className="flex items-start gap-3"
                >
                  <img
                    src={item.image}
                    alt=""
                    className="size-12 shrink-0 rounded-md object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="m-0 text-sm font-semibold text-ink">
                          {item.name}
                          {item.qty && item.qty > 1 ? ` (x${item.qty})` : ""}
                        </p>
                        <p className="m-0 mt-1 text-xs text-muted">
                          {item.subtitle}
                        </p>
                      </div>
                      <p className="m-0 shrink-0 text-sm font-medium text-ink">
                        {item.price}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-2 border-t border-stroke pt-4 text-sm">
              <div className="flex justify-between gap-3 text-muted">
                <span>Subtotal</span>
                <span className="text-ink">{order.subtotal}</span>
              </div>
              <div className="flex justify-between gap-3 text-muted">
                <span>Tax</span>
                <span className="text-ink">{order.tax}</span>
              </div>
              <div className="flex justify-between gap-3 text-muted">
                <span>Delivery</span>
                <span className="text-ink">{order.delivery}</span>
              </div>
              <div className="flex justify-between gap-3 pt-1 text-base font-semibold text-ink">
                <span>Total</span>
                <span>{order.total}</span>
              </div>
            </div>
          </section>

          <section className="mt-8">
            <h3 className="m-0 text-[11px] font-semibold tracking-[1.4px] text-muted-3 uppercase">
              Payment details
            </h3>
            <div className="mt-4 flex items-center justify-between gap-3 text-sm">
              <span className="text-muted">Payment method</span>
              <span className="inline-flex items-center gap-1.5 font-semibold tracking-tight text-[#0ba4db]">
                <span className="grid size-5 place-items-center rounded-full bg-[#0ba4db] text-[10px] font-bold text-white">
                  P
                </span>
                paystack
              </span>
            </div>
          </section>

          <section className="mt-8 pb-2">
            <h3 className="m-0 text-[11px] font-semibold tracking-[1.4px] text-muted-3 uppercase">
              Delivery details
            </h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-start justify-between gap-4">
                <dt className="text-muted">Delivery method</dt>
                <dd className="m-0 text-right text-ink">{order.deliveryMethod}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-muted">Delivery address</dt>
                <dd className="m-0 max-w-[220px] text-right text-ink">
                  {order.deliveryAddress}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-muted">Estimated time</dt>
                <dd className="m-0 text-right text-ink">{order.estimatedTime}</dd>
              </div>
            </dl>
          </section>
        </div>

        <div className="border-t border-stroke px-5 py-4 sm:px-6">
          <p className="m-0 flex items-start gap-2 text-xs leading-5 text-muted">
            <span
              className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border border-muted text-[10px] font-semibold"
              aria-hidden
            >
              i
            </span>
            You can only cancel this order within 20 minutes of placing it. Once
            this window expires, cancellation will no longer be available.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#e05a5a] bg-white px-4 text-sm font-medium text-[#e05a5a]"
            >
              Cancel
            </button>
            <button
              type="button"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-purple-500 px-4 text-sm font-medium text-white"
            >
              Confirm delivery
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
