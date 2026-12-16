import type { OrderDetail, OrderStatus } from "./OrderDetailsDrawer";

export type Order = {
  id: string;
  itemsLabel: string;
  images: string[];
  extraCount?: number;
  date: string;
  total: string;
  status: OrderStatus;
};

export const tabs = ["All", "Delivering", "Completed", "Cancelled"] as const;
export type OrdersTab = (typeof tabs)[number];

export const orders: Order[] = [
  {
    id: "95214362",
    itemsLabel: "Maletsunyane Shawl (2X), Maletsunyane Throws",
    images: ["/assets/cart-item-1.webp", "/assets/hero.webp"],
    extraCount: 2,
    date: "20, Nov 2026",
    total: "₦954,340.32",
    status: "Completed",
  },
  {
    id: "95214363",
    itemsLabel: "Maletsunyane Shawl (2X), Maletsunyane Throws",
    images: ["/assets/hero.webp"],
    date: "20, Nov 2026",
    total: "₦954,340.32",
    status: "Delivering",
  },
  {
    id: "95214364",
    itemsLabel: "Maletsunyane Shawl (2X), Maletsunyane Throws",
    images: ["/assets/scatters.webp"],
    date: "20, Nov 2026",
    total: "₦954,340.32",
    status: "Cancelled",
  },
  {
    id: "95214365",
    itemsLabel: "Maletsunyane Shawl (2X), Maletsunyane Throws",
    images: ["/assets/blankets.webp", "/assets/cart-item-1.webp"],
    extraCount: 2,
    date: "20, Nov 2026",
    total: "₦954,340.32",
    status: "Completed",
  },
  {
    id: "95214366",
    itemsLabel: "Maletsunyane Shawl (2X), Maletsunyane Throws",
    images: ["/assets/hero.webp"],
    date: "20, Nov 2026",
    total: "₦954,340.32",
    status: "Delivering",
  },
  {
    id: "95214367",
    itemsLabel: "Maletsunyane Shawl (2X), Maletsunyane Throws",
    images: ["/assets/textile-close.webp"],
    date: "20, Nov 2026",
    total: "₦954,340.32",
    status: "Cancelled",
  },
  {
    id: "95214368",
    itemsLabel: "Maletsunyane Shawl (2X), Maletsunyane Throws",
    images: ["/assets/cart-item-1.webp", "/assets/blankets.webp"],
    extraCount: 2,
    date: "20, Nov 2026",
    total: "₦954,340.32",
    status: "Completed",
  },
];

export const statusStyles: Record<OrderStatus, string> = {
  Completed: "bg-[#e7f6ec] text-[#1f7a3f]",
  Delivering: "bg-[#fff3e0] text-[#c26a00]",
  Cancelled: "bg-[#fde8e8] text-[#c0392b]",
};

export const pageNumbers = [1, 2, 3, "…", 10, 11, 12] as const;

export function filterOrders(
  list: Order[],
  tab: OrdersTab,
  query: string,
): Order[] {
  const q = query.trim().toLowerCase();
  return list.filter((order) => {
    const matchTab = tab === "All" || order.status === tab;
    const matchQuery =
      !q ||
      order.id.includes(q) ||
      order.itemsLabel.toLowerCase().includes(q) ||
      order.status.toLowerCase().includes(q);
    return matchTab && matchQuery;
  });
}

export function toOrderDetail(order: Order): OrderDetail {
  const packedDone = order.status !== "Cancelled";
  const deliveryDone = order.status === "Completed";

  return {
    id: order.id,
    status: order.status,
    placedAt: "June 8, 2026, 11:30 am",
    items: [
      {
        name: "Mokorotlo Woven Throw",
        subtitle: "Yolk · Geometric weave",
        price: "₦78,000",
        image: order.images[0] ?? "/assets/cart-item-1.webp",
      },
      {
        name: "Mokorotlo Woven Throw",
        subtitle: "Yolk · Geometric weave",
        price: "₦78,000",
        image: order.images[1] ?? order.images[0] ?? "/assets/hero.webp",
        qty: 3,
      },
    ],
    subtotal: "₦234,000",
    tax: "₦11,700",
    delivery: "₦4,500",
    total: order.total,
    paymentMethod: "paystack",
    deliveryMethod: "Trips & Taverns delivery",
    deliveryAddress: "No 32, Sanwo olu street, Ikeja",
    estimatedTime: "20 Mins",
    timeline: [
      {
        label: "Ordered",
        at: "June 8, 2026, 11:30 am",
        done: true,
      },
      {
        label: "Order packed",
        at: packedDone ? "June 8, 2026, 11:30 am" : "Pending",
        done: packedDone,
      },
      {
        label: "Delivery",
        at: deliveryDone ? "June 8, 2026, 11:30 am" : "June 8, 2026",
        done: deliveryDone,
      },
    ],
  };
}
