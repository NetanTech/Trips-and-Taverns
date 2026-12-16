"use client";

import type { ReactNode } from "react";
import { StoreProvider } from "@/context/StoreContext";

export function Providers({ children }: { children: ReactNode }) {
  return <StoreProvider>{children}</StoreProvider>;
}
