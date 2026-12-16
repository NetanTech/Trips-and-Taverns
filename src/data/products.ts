export type Product = {
  id: string;
  name: string;
  price: number;
  subtitle: string;
  category: "Blankets" | "Shawls" | "Throws" | "Scatters" | "Argan oil";
  image: string;
  origin?: string;
  description?: string;
  images?: string[];
};

export const products: Product[] = [
  {
    id: "maletsunyane-shawl",
    name: "Maletsunyane Shawl",
    price: 54000,
    subtitle: "Ochre · Pin-stripe",
    category: "Shawls",
    image: "/assets/hero.webp",
    origin: "Sotho communities, Southern Africa",
    description:
      "A tactile woven shawl from Southern African craft traditions. Soft, generous, and made to be lived with. Ships worldwide in 7 to 14 days.",
  },
  {
    id: "maletsunyane-shawl-2",
    name: "Maletsunyane Shawl",
    price: 54000,
    subtitle: "Ochre · Pin-stripe",
    category: "Shawls",
    image: "/assets/hero.webp",
    origin: "Sotho communities, Southern Africa",
  },
  {
    id: "senqu-scatter",
    name: "Senqu Scatter Pair",
    price: 54000,
    subtitle: "Indigo · Linear motif",
    category: "Scatters",
    image: "/assets/scatters.webp",
    origin: "Sotho communities, Southern Africa",
  },
  {
    id: "senqu-scatter-2",
    name: "Senqu Scatter Pair",
    price: 54000,
    subtitle: "Indigo · Linear motif",
    category: "Scatters",
    image: "/assets/scatters.webp",
  },
  {
    id: "mokorotlo-throw",
    name: "Mokorotlo Woven Throw",
    price: 78000,
    subtitle: "Yolk · Geometric weave",
    category: "Throws",
    image: "/assets/cart-item-1.webp",
    origin: "Sotho communities, Southern Africa",
    description:
      "A tactile woven throw from Southern African craft traditions. Soft, generous, and made to be lived with. Ships worldwide in 7 to 14 days.",
    images: [
      "/assets/cart-item-1.webp",
      "/assets/textile-close.webp",
      "/assets/blankets.webp",
      "/assets/hero.webp",
    ],
  },
  {
    id: "thaba-throw",
    name: "Thaba Studio Throw",
    price: 86000,
    subtitle: "Emerald · Stripe",
    category: "Throws",
    image: "/assets/argan.webp",
  },
  {
    id: "emirena-blanket",
    name: "Emirena Blanket",
    price: 112000,
    subtitle: "For kings · Ceremonial weave",
    category: "Blankets",
    image: "/assets/blankets.webp",
    origin: "Sotho communities, Southern Africa",
    description:
      "Named piece meaning \"for kings\". Soft, generous, and rooted in place.",
  },
  {
    id: "pure-argan",
    name: "Pure Argan Oil",
    price: 32000,
    subtitle: "Essaouira · Women's cooperative",
    category: "Argan oil",
    image: "/assets/argan.webp",
    origin: "Essaouira, Morocco",
  },
];

export const formatNGN = (n: number) =>
  `₦${n.toLocaleString("en-NG")}`;

export const getProduct = (id: string) =>
  products.find((p) => p.id === id);

export const byCategory = (category: string) =>
  products.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase(),
  );

export const shopProducts = () => {
  const row = [
    products[0],
    products[1],
    products[2],
    products[3],
  ];
  return [...row, ...row, ...row, ...row];
};
