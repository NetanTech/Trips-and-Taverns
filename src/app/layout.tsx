import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Providers } from "./providers";
import { Layout } from "@/components/Layout";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trips & Taverns",
  description:
    "Basotho textiles and artisan goods researched at source. Rare finds from hinterlands, made by women.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Inter:wght@400;500&family=Playfair+Display:ital,wght@0,400;0,500;0,700;1,700&family=Poppins:wght@500&display=swap"
        />
        <link rel="preload" as="image" href="/assets/hero.webp" />
      </head>
      <body>
        <Providers>
          <Layout>{children}</Layout>
        </Providers>
      </body>
    </html>
  );
}
