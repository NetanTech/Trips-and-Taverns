"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/Container";
import {
  audiences,
  destinations,
  durationOptions,
  type DurationFilter,
} from "@/data/journeys";
import { cn } from "@/lib/cn";
import { useJourneyState } from "./JourneyState";

type DestinationFilter = "all" | "lesotho" | "essaouira";

export default function Filters() {
  const {
    destination,
    audience,
    duration,
    visible,
    setDestination,
    setAudience,
    setDuration,
  } = useJourneyState();
  const count = visible.length;
  const destinationLabel =
    destination === "all"
      ? "All"
      : (destinations.find((place) => place.id === destination)?.name ?? "All");

  return (
    <Container className="flex flex-wrap items-center gap-3 py-8">
      <FilterSelect
        label="Destination"
        value={destinationLabel}
        options={[
          { id: "all", label: "All" },
          ...destinations.map((place) => ({ id: place.id, label: place.name })),
        ]}
        onChange={(id) => setDestination(id as DestinationFilter)}
      />

      <div className="inline-flex max-w-full items-center overflow-x-auto rounded-lg bg-[#efe6dc] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {audiences.map((item) => {
          const selected = item === audience;
          return (
            <button
              key={item}
              type="button"
                onClick={() => setAudience(item)}
              className={cn(
                "shrink-0 rounded-md px-3 py-1.5 text-sm leading-5 whitespace-nowrap",
                selected ? "bg-[#e4d9cc] text-ink" : "text-ink/80 hover:bg-white/50",
              )}
            >
              {item}
            </button>
          );
        })}
      </div>

      <FilterSelect
        label="Duration"
        value={durationOptions.find((item) => item.id === duration)?.label ?? "Any length"}
        options={durationOptions.map((item) => ({ id: item.id, label: item.label }))}
        onChange={(id) => setDuration(id as DurationFilter)}
      />

      <p className="m-0 ml-auto text-sm text-muted-3">
        {count} {count === 1 ? "journey" : "journeys"}
      </p>
    </Container>
  );
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { id: string; label: string }[];
  onChange: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="inline-flex items-center gap-2 rounded-lg border border-stroke bg-white px-3 py-2 text-sm"
      >
        <span className="text-muted">{label}</span>
        <span className="font-medium text-ink">{value}</span>
        <img
          src="/assets/icon-chevron.svg"
          alt=""
          width={16}
          height={16}
          className={cn("transition-transform", open && "rotate-180")}
        />
      </button>
      {open && (
        <div className="absolute top-[calc(100%+6px)] left-0 z-20 min-w-full rounded-lg border border-stroke bg-white py-1 shadow-[0_12px_32px_rgba(16,25,40,0.08)]">
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              className="block w-full px-3 py-2 text-left text-sm hover:bg-marble-100"
              onClick={() => {
                onChange(option.id);
                setOpen(false);
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
