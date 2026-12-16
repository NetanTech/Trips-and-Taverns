"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  journeys,
  type AudienceFilter,
  type DurationFilter,
  type Journey,
} from "@/data/journeys";

type DestinationFilter = "all" | "lesotho" | "essaouira";

type JourneyStateValue = {
  destination: DestinationFilter;
  audience: AudienceFilter;
  duration: DurationFilter;
  visible: Journey[];
  setDestination: (id: DestinationFilter) => void;
  setAudience: (id: AudienceFilter) => void;
  setDuration: (id: DurationFilter) => void;
};

const JourneyContext = createContext<JourneyStateValue | null>(null);

export function JourneyState({ children }: { children: ReactNode }) {
  const [destination, setDestination] = useState<DestinationFilter>("all");
  const [audience, setAudience] = useState<AudienceFilter>("All");
  const [duration, setDuration] = useState<DurationFilter>("any");

  const visible = useMemo(() => {
    return journeys.filter((trip) => {
      if (destination !== "all" && trip.destinationId !== destination) return false;
      if (audience !== "All" && !trip.audiences.includes(audience)) return false;
      if (duration !== "any" && trip.duration !== duration) return false;
      return true;
    });
  }, [audience, destination, duration]);

  const value = useMemo(
    () => ({
      destination,
      audience,
      duration,
      visible,
      setDestination,
      setAudience,
      setDuration,
    }),
    [audience, destination, duration, visible],
  );

  return (
    <JourneyContext.Provider value={value}>
      <div className="bg-marble-100">{children}</div>
    </JourneyContext.Provider>
  );
}

export function useJourneyState() {
  const value = useContext(JourneyContext);
  if (!value) {
    throw new Error("useJourneyState must be used inside JourneyState");
  }
  return value;
}
