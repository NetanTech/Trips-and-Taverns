"use client";

import OrdersTable from "./OrdersTable";
import { filterOrders, orders, type Order } from "./data";

type Props = {
  query: string;
  onTrack: (order: Order) => void;
};

export default function AllOrders({ query, onTrack }: Props) {
  return (
    <OrdersTable
      orders={filterOrders(orders, "All", query)}
      onTrack={onTrack}
    />
  );
}
