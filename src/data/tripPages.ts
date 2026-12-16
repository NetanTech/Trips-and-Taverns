export type TripDay = { title: string; body: string };

export type Departure = {
  id: string;
  label: string;
  places: string;
  tone: "open" | "few" | "available";
};

export type TripPage = {
  nights: number;
  meetsIn: string;
  regionLabel: string;
  overview: string;
  gallery: string[];
  itinerary: TripDay[];
  included: string[];
  excluded: string[];
  meetingPoint: string;
  packing: string;
  access: string;
  partners: string;
  adultPrice: number | null;
  departures: Departure[];
};

export const tripPages: Record<string, TripPage> = {
  "blanket-road": {
    nights: 5,
    meetsIn: "Meets in Maseru",
    regionLabel: "Lesotho highlands, Southern Africa",
    overview:
      "Six days in the Lesotho highlands, following the blanket from the sheep to the shoulder. You stay in small guesthouses, spend two days with women weavers, and see blankets worn the way they have been for generations.",
    gallery: [
      "/assets/journey-hero.png",
      "/assets/textile-close.webp",
      "/assets/hero.webp",
    ],
    itinerary: [
      {
        title: "Arrive in Maseru",
        body: "Meet your local host, settle in, dinner and a first look at blankets in the market.",
      },
      {
        title: "Into the highlands",
        body: "Drive the mountain road to a highland village. Evening walk.",
      },
      {
        title: "With the weavers",
        body: "A full day in a weaving workshop: wool, dye and loom.",
      },
      {
        title: "Motifs and meanings",
        body: "Learn how patterns are named, and what each one is worn for.",
      },
      {
        title: "Village day",
        body: "Market morning, a family lunch, and free time to walk.",
      },
      {
        title: "Return to Maseru",
        body: "Drive back, final dinner, departures.",
      },
    ],
    included: [
      "5 nights in guesthouses",
      "Ground transport from Maseru",
      "Two workshop days with weavers",
      "Most meals, local host throughout",
    ],
    excluded: [
      "International flights",
      "Visas and travel insurance",
      "Personal purchases",
      "Tips",
    ],
    meetingPoint:
      "Guesthouse in Maseru, day 1 from 2pm. Airport pickup on request.",
    packing:
      "Warm layers (nights are cold), walking shoes, sun hat, a small daypack.",
    access:
      "Mountain roads and uneven village paths. Tell us your needs and we will plan around them.",
    partners:
      "Local partners and operators in Lesotho. Partner credit shown here once confirmed.",
    adultPrice: 1850,
    departures: [
      { id: "mar", label: "14-19 Mar 2027", places: "8 places left", tone: "available" },
      { id: "apr", label: "18-23 Apr 2027", places: "3 places left", tone: "few" },
      { id: "sep", label: "12-17 Sep 2027", places: "Open", tone: "open" },
    ],
  },
  "inside-the-loom": {
    nights: 3,
    meetsIn: "Meets in the highlands",
    regionLabel: "Lesotho highlands, Southern Africa",
    overview:
      "Four days with the makers. Most of the time is in the weaving workshops, with one evening in the village.",
    gallery: [
      "/assets/textile-close.webp",
      "/assets/journey-hero.png",
      "/assets/hero.webp",
    ],
    itinerary: [
      {
        title: "Arrive and settle",
        body: "Meet the host and walk the village before the workshop days.",
      },
      {
        title: "Wool and dye",
        body: "A full day with the weavers, from fleece to colour.",
      },
      {
        title: "On the loom",
        body: "Sit with a maker and follow one cloth through the loom.",
      },
      {
        title: "Depart",
        body: "Morning in the workshop, then the drive back.",
      },
    ],
    included: [
      "3 nights in a guesthouse",
      "Workshop days with weavers",
      "Most meals",
      "Local host",
    ],
    excluded: [
      "International flights",
      "Visas and travel insurance",
      "Personal purchases",
      "Tips",
    ],
    meetingPoint: "Highland village guesthouse. Pickup from Maseru on request.",
    packing: "Warm layers, closed shoes, and a notebook if you design cloth.",
    access:
      "The workshop floor is uneven. Tell us what you need and we will plan around it.",
    partners: "Arranged with weaving workshops in the Lesotho highlands.",
    adultPrice: null,
    departures: [
      { id: "may", label: "May 2027, flexible", places: "Quote only", tone: "open" },
    ],
  },
  "argan-coast": {
    nights: 4,
    meetsIn: "Meets in Essaouira",
    regionLabel: "Essaouira, Morocco",
    overview:
      "Five days on the Atlantic coast: a morning with the women's cooperative, then the medina, the mills, and time by the water.",
    gallery: ["/assets/essaouira.png", "/assets/argan.webp", "/assets/story-hero.webp"],
    itinerary: [
      {
        title: "Arrive in Essaouira",
        body: "Settle in and walk the ramparts at the end of the day.",
      },
      {
        title: "The cooperative",
        body: "A morning with the women who crack and press the argan.",
      },
      {
        title: "Medina and mills",
        body: "The press houses, then a slow afternoon in the medina.",
      },
      {
        title: "Coast day",
        body: "A free day by the Atlantic, with the host nearby.",
      },
      {
        title: "Depart",
        body: "Breakfast and onward travel.",
      },
    ],
    included: [
      "4 nights",
      "Cooperative visit",
      "Local host",
      "Most breakfasts",
    ],
    excluded: [
      "International flights",
      "Visas and travel insurance",
      "Personal purchases",
      "Tips",
    ],
    meetingPoint: "Essaouira medina, day 1 from 3pm.",
    packing: "Light layers, a scarf for the wind, and comfortable walking shoes.",
    access: "Medina streets are uneven. Tell us what you need before you travel.",
    partners: "Arranged with a women's cooperative in Essaouira.",
    adultPrice: 1420,
    departures: [
      { id: "apr", label: "12-16 Apr 2027", places: "6 places left", tone: "available" },
      { id: "jun", label: "8-12 Jun 2027", places: "Open", tone: "open" },
    ],
  },
  "nut-to-oil": {
    nights: 6,
    meetsIn: "Meets in Essaouira",
    regionLabel: "Essaouira, Morocco",
    overview:
      "Seven days from the hillside trees to the bottle, with the women who press the oil and slow days by the sea.",
    gallery: ["/assets/story-hero.webp", "/assets/essaouira.png", "/assets/argan.webp"],
    itinerary: [
      {
        title: "Arrive",
        body: "Meet the host in Essaouira and settle in.",
      },
      {
        title: "The hillside",
        body: "Walk the argan trees with the cooperative.",
      },
      {
        title: "Cracking day",
        body: "Sit with the women who crack the nuts by hand.",
      },
      {
        title: "The press",
        body: "Follow the roast and the press through to the oil.",
      },
      {
        title: "Medina",
        body: "A slower day in the medina and the port.",
      },
      {
        title: "By the sea",
        body: "A free day. The host is nearby if you want company.",
      },
      {
        title: "Depart",
        body: "Breakfast and onward travel.",
      },
    ],
    included: [
      "6 nights",
      "Cooperative and hillside visits",
      "Local host",
      "Most breakfasts",
    ],
    excluded: [
      "International flights",
      "Visas and travel insurance",
      "Personal purchases",
      "Tips",
    ],
    meetingPoint: "Essaouira, day 1 from 3pm.",
    packing: "Light layers, sun protection, and walking shoes.",
    access: "Hill paths and medina streets are uneven. Tell us what you need.",
    partners: "Arranged with a women's cooperative in Essaouira.",
    adultPrice: 1690,
    departures: [
      { id: "apr", label: "12-18 Apr 2027", places: "4 places left", tone: "few" },
      { id: "sep", label: "6-12 Sep 2027", places: "Open", tone: "open" },
    ],
  },
};

export const getTripPage = (id: string) => tripPages[id];
