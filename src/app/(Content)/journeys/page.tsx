import type { Metadata } from "next";
import AllJourneys from "./components/AllJourneys";
import Destinations from "./components/Destinations";
import Filters from "./components/Filters";
import GroupBanner from "./components/GroupBanner";
import Hero from "./components/Hero";
import { JourneyState } from "./components/JourneyState";

export const metadata: Metadata = {
  title: "Journeys · Trips & Taverns",
  description:
    "Trips to the places our goods come from, arranged with local partners and operators.",
};

export default function Page() {
  return (
    <JourneyState>
      <Hero />
      <Filters />
      <Destinations />
      <AllJourneys />
      <GroupBanner />
    </JourneyState>
  );
}
