"use client";

import { useState } from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Container } from "@/components/Container";
import AllOrders from "./AllOrders";
import CancelledOrders from "./CancelledOrders";
import CompletedOrders from "./CompletedOrders";
import DeliveringOrders from "./DeliveringOrders";
import {
  OrderDetailsDrawer,
  type OrderDetail,
} from "./OrderDetailsDrawer";
import OrdersPagination from "./OrdersPagination";
import OrdersTabs from "./OrdersTabs";
import OrdersToolbar from "./OrdersToolbar";
import { toOrderDetail, type Order, type OrdersTab } from "./data";

export default function Orders() {
  const [tab, setTab] = useState<OrdersTab>("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(3);
  const [selected, setSelected] = useState<OrderDetail | null>(null);

  const onTrack = (order: Order) => setSelected(toOrderDetail(order));

  return (
    <div className="pb-20">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Orders" }]} />

      <Container className="mt-4">
        <h1 className="m-0 font-display text-[40px] font-medium leading-none tracking-[-0.8px] text-ink max-md:text-[32px]">
          Orders
        </h1>

        <section className="mt-6 items-center justify-between gap-3 rounded-xl bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.05),0_1px_3px_rgba(16,24,40,0.1)]">
          <OrdersTabs
            active={tab}
            onChange={(next) => {
              setTab(next);
              setPage(1);
            }}
          />
          <OrdersToolbar query={query} onQueryChange={setQuery} />

          {tab === "All" && <AllOrders query={query} onTrack={onTrack} />}
          {tab === "Delivering" && (
            <DeliveringOrders query={query} onTrack={onTrack} />
          )}
          {tab === "Completed" && (
            <CompletedOrders query={query} onTrack={onTrack} />
          )}
          {tab === "Cancelled" && (
            <CancelledOrders query={query} onTrack={onTrack} />
          )}

          <OrdersPagination page={page} onPageChange={setPage} />
        </section>
      </Container>

      <OrderDetailsDrawer
        order={selected}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}
