"use client";

import { cn } from "@/lib/cn";
import { tabs, type OrdersTab } from "./data";

type Props = {
  active: OrdersTab;
  onChange: (tab: OrdersTab) => void;
};

export default function OrdersTabs({ active, onChange }: Props) {
  return (
    <div className="flex gap-8 overflow-x-auto border-b border-gray-100 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {tabs.map((item) => {
        const selected = item === active;
        return (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            className={cn(
              "relative shrink-0 pb-3 text-base leading-6 tracking-[-0.32px] transition-colors",
              selected
                ? "font-semibold text-ink"
                : "font-normal text-muted hover:text-ink",
            )}
          >
            {item}
            {selected && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-purple-500" />
            )}
          </button>
        );
      })}
    </div>
  );
}
