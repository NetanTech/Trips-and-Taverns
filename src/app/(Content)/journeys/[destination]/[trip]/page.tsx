import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Container } from "@/components/Container";
import { getDestination, getTrip, journeys } from "@/data/journeys";
import { getTripPage } from "@/data/tripPages";
import BookingCard from "./components/BookingCard";
import TripGallery from "./components/TripGallery";
import TripStory from "./components/TripStory";

type Props = {
  params: Promise<{ destination: string; trip: string }>;
};

export function generateStaticParams() {
  return journeys.map((trip) => ({
    destination: trip.destinationId,
    trip: trip.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { destination, trip: tripId } = await params;
  const trip = getTrip(destination, tripId);
  if (!trip) return { title: "Journey · Trips & Taverns" };
  return { title: `${trip.title} · Trips & Taverns`, description: trip.summary };
}

export default async function Page({ params }: Props) {
  const { destination, trip: tripId } = await params;
  const place = getDestination(destination);
  const trip = getTrip(destination, tripId);
  const detail = trip ? getTripPage(trip.id) : undefined;
  if (!place || !trip || !detail) notFound();

  return (
    <div className="bg-marble-100 pb-20">
      <Breadcrumb
        items={[
          { label: "Journeys", to: "/journeys" },
          { label: place.name, to: `/journeys/${place.id}` },
          { label: trip.title },
        ]}
      />
      <Container>
        <TripGallery images={detail.gallery} />
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
          <TripStory trip={trip} page={detail} />
          <BookingCard trip={trip} page={detail} />
        </div>
      </Container>
    </div>
  );
}
