"use client";

import OrdersTable from "./OrdersTable";
import { filterOrders, orders, type Order } from "./data";

type Props = {
  query: string;
  onTrack: (order: Order) => void;
};

export default function DeliveringOrders({ query, onTrack }: Props) {
  return (
    <OrdersTable
      orders={filterOrders(orders, "Delivering", query)}
      onTrack={onTrack}
    />
  );
}
