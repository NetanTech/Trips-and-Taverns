import type { Metadata } from "next";
import Groups from "./components/Groups";

export const metadata: Metadata = {
  title: "Groups and MICE · Trips & Taverns",
  description:
    "Bespoke itineraries, conference add-ons and retreats for companies, associations and large groups.",
};

export default function Page() {
  return <Groups />;
}
