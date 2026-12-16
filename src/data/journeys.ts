export type Audience = "Individuals" | "Families" | "Groups" | "Companies";
export type DurationBand = "short" | "longer";

export type Journey = {
  id: string;
  title: string;
  destinationId: "lesotho" | "essaouira";
  place: string;
  summary: string;
  priceLabel: string;
  image: string;
  badge: "Book online or quote" | "Quote only";
  audiences: Audience[];
  days: number;
  duration: DurationBand;
  partyLabel: string;
};

export const durationOptions = [
  { id: "any", label: "Any length" },
  { id: "short", label: "Up to 5 days" },
  { id: "longer", label: "6 days or more" },
] as const;

export type DurationFilter = (typeof durationOptions)[number]["id"];

export const audiences = [
  "All",
  "Individuals",
  "Families",
  "Groups",
  "Companies",
] as const;

export type AudienceFilter = (typeof audiences)[number];

export type Destination = {
  id: "lesotho" | "essaouira";
  name: string;
  kicker: string;
  image: string;
  summary: string;
  eyebrow: string;
  intro: string;
  placeTitle: string;
  placeBody: string;
  placeImage: string;
  facts: { label: string; value: string }[];
  makersImage: string;
  makersTitle: string;
  makersBody: string;
  productIds: string[];
  shopHref: string;
};

export const destinations: Destination[] = [
  {
    id: "lesotho",
    name: "Lesotho highlands",
    kicker: "Southern Africa",
    image: "/assets/journey-hero.png",
    summary: "Goods from here: blankets, shawls, throws, scatters",
    eyebrow: "Southern Africa · Lesotho · Highland villages",
    intro:
      "Where Basotho blankets are woven, worn and passed down. Our textiles come from these communities.",
    placeTitle: "A blanket for every season of life.",
    placeBody:
      "In the high villages of Lesotho, a blanket is coat, gift and ceremony. Patterns carry names and meanings, and a good one is kept for a lifetime. This is where our blankets, shawls, throws and scatters begin.",
    placeImage: "/assets/journey-hero.png",
    facts: [
      { label: "Country", value: "Lesotho" },
      { label: "Region", value: "Highlands" },
      { label: "Community", value: "Sotho villages" },
    ],
    makersImage: "/assets/hero.webp",
    makersTitle: "Women who weave by hand.",
    makersBody:
      "We name the community and the craft, buy at fair prices and bring the work to buyers who will keep it. On a journey you can visit the workshops and meet the weavers.",
    productIds: [
      "maletsunyane-shawl",
      "emirena-blanket",
      "mokorotlo-throw",
      "senqu-scatter",
    ],
    shopHref: "/shop",
  },
  {
    id: "essaouira",
    name: "Essaouira",
    kicker: "Morocco",
    image: "/assets/essaouira.png",
    summary: "Goods from here: pure argan oil",
    eyebrow: "Morocco · Essaouira · Atlantic coast",
    intro:
      "Where argan is pressed by a women's cooperative, then carried from the hillside to the medina.",
    placeTitle: "From the tree to the bottle.",
    placeBody:
      "On the Atlantic coast, argan is cracked, roasted and pressed by hand. The oil in the shop starts in these cooperatives, not in a blended import.",
    placeImage: "/assets/essaouira.png",
    facts: [
      { label: "Country", value: "Morocco" },
      { label: "Region", value: "Atlantic coast" },
      { label: "Community", value: "Women's cooperative" },
    ],
    makersImage: "/assets/argan.webp",
    makersTitle: "Women who press the oil.",
    makersBody:
      "We buy from the cooperative that presses the oil and name Essaouira on the bottle. A journey can include a morning in the workshop and a slow day by the mills.",
    productIds: ["pure-argan"],
    shopHref: "/shop",
  },
];

export const getDestination = (id: string) =>
  destinations.find((place) => place.id === id);

export const getTrip = (destinationId: string, tripId: string) =>
  journeys.find(
    (trip) => trip.destinationId === destinationId && trip.id === tripId,
  );

export const journeys: Journey[] = [
  {
    id: "blanket-road",
    title: "The blanket road",
    destinationId: "lesotho",
    place: "Lesotho highlands",
    summary:
      "Weavers, wool and the high villages where Basotho blankets are worn every day.",
    priceLabel: "From $1,850 per adult",
    image: "/assets/blankets.webp",
    badge: "Book online or quote",
    audiences: ["Individuals", "Families", "Groups"],
    days: 6,
    duration: "longer",
    partyLabel: "Individuals · Families · Groups",
  },
  {
    id: "inside-the-loom",
    title: "Inside the loom",
    destinationId: "lesotho",
    place: "Lesotho highlands",
    summary:
      "A slower trip for makers and designers: three days in the weaving workshops.",
    priceLabel: "Quote on request",
    image: "/assets/textile-close.webp",
    badge: "Quote only",
    audiences: ["Groups"],
    days: 4,
    duration: "short",
    partyLabel: "Small groups",
  },
  {
    id: "argan-coast",
    title: "Argan, coast and cooperative",
    destinationId: "essaouira",
    place: "Essaouira, Morocco",
    summary:
      "A morning with a women's cooperative in Essaouira, then the medina and the Atlantic coast.",
    priceLabel: "From $1,420 per adult",
    image: "/assets/story-hero.webp",
    badge: "Book online or quote",
    audiences: ["Individuals", "Families", "Groups"],
    days: 5,
    duration: "short",
    partyLabel: "Individuals · Families · Groups",
  },
  {
    id: "nut-to-oil",
    title: "From nut to oil",
    destinationId: "essaouira",
    place: "Essaouira, Morocco",
    summary:
      "Follow argan from tree to bottle with the women who press it, then slow days by the sea.",
    priceLabel: "From $1,690 per adult",
    image: "/assets/cart-item-1.webp",
    badge: "Book online or quote",
    audiences: ["Families", "Groups"],
    days: 7,
    duration: "longer",
    partyLabel: "Families · Groups",
  },
];
