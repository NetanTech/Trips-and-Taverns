import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { destinations, getDestination } from "@/data/journeys";
import DestinationHero from "./components/DestinationHero";
import GoodsFromHere from "./components/GoodsFromHere";
import PlanTrip from "./components/PlanTrip";
import TheMakers from "./components/TheMakers";
import ThePlace from "./components/ThePlace";
import TripsFromHere from "./components/TripsFromHere";

type Props = {
  params: Promise<{ destination: string }>;
};

export function generateStaticParams() {
  return destinations.map((place) => ({ destination: place.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { destination } = await params;
  const place = getDestination(destination);
  if (!place) return { title: "Destination · Trips & Taverns" };
  return {
    title: `${place.name} · Trips & Taverns`,
    description: place.intro,
  };
}

export default async function Page({ params }: Props) {
  const { destination } = await params;
  const place = getDestination(destination);
  if (!place) notFound();

  return (
    <div className="bg-marble-100">
      <DestinationHero place={place} />
      <ThePlace place={place} />
      <TheMakers place={place} />
      <GoodsFromHere place={place} />
      <TripsFromHere place={place} />
      <PlanTrip place={place} />
    </div>
  );
}
