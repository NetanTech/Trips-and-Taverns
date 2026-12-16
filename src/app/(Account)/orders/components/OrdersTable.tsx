"use client";

import { cn } from "@/lib/cn";
import { statusStyles, type Order } from "./data";

type Props = {
  orders: Order[];
  onTrack: (order: Order) => void;
};

export default function OrdersTable({ orders, onTrack }: Props) {
  return (
    <div className="mt-6 overflow-x-auto rounded-xl border-b border-gray-100 bg-white">
      <table className="w-full min-w-[920px] border-collapse text-left">
        <thead>
          <tr className="border-b border-gray-100 text-sm text-muted">
            <th className="px-5 py-4 font-medium">Items</th>
            <th className="px-5 py-4 font-medium">Order ID</th>
            <th className="px-5 py-4 font-medium">Date</th>
            <th className="px-5 py-4 font-medium">Total Price</th>
            <th className="px-5 py-4 font-medium">Status</th>
            <th className="px-5 py-4 font-medium">Action</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr
              key={order.id}
              className="border-b border-gray-100 last:border-b-0"
            >
              <td className="px-5 py-4">
                <div className="flex max-w-[360px] items-center gap-3">
                  <div className="relative flex shrink-0">
                    {order.images.slice(0, 2).map((src, i) => (
                      <img
                        key={`${order.id}-${src}-${i}`}
                        src={src}
                        alt=""
                        className={cn(
                          "size-11 rounded-md object-cover",
                          i > 0 && "-ml-3 ring-2 ring-white",
                        )}
                      />
                    ))}
                    {order.extraCount ? (
                      <span className="absolute -right-1 -bottom-1 rounded bg-ink px-1.5 py-0.5 text-[10px] leading-none text-white">
                        +{order.extraCount}
                      </span>
                    ) : null}
                  </div>
                  <p className="m-0 line-clamp-2 text-sm leading-5 text-ink">
                    {order.itemsLabel}
                  </p>
                </div>
              </td>
              <td className="px-5 py-4 text-sm text-ink">#{order.id}</td>
              <td className="px-5 py-4 text-sm text-ink">{order.date}</td>
              <td className="px-5 py-4 text-sm font-medium text-ink">
                {order.total}
              </td>
              <td className="px-5 py-4">
                <span
                  className={cn(
                    "inline-flex rounded-pill px-3 py-1 text-sm font-medium",
                    statusStyles[order.status],
                  )}
                >
                  {order.status}
                </span>
              </td>
              <td className="px-5 py-4">
                <button
                  type="button"
                  onClick={() => onTrack(order)}
                  className="inline-flex min-h-10 items-center justify-center rounded-lg border border-ink px-4 text-sm text-ink"
                >
                  Track order
                </button>
              </td>
            </tr>
          ))}
          {orders.length === 0 && (
            <tr>
              <td
                colSpan={6}
                className="px-5 py-12 text-center text-base text-muted"
              >
                No orders match this view.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
