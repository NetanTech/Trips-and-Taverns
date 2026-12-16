"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  href: string;
  children: ReactNode;
  onClick?: () => void;
  className?: string;
};

export function NavLink({ href, children, onClick, className }: Props) {
  const pathname = usePathname();
  const active =
    pathname === href ||
    (href !== "/" && pathname.startsWith(`${href}/`)) ||
    (href === "/collections" && pathname.startsWith("/collections"));

  return (
    <Link
      href={href}
      className={cn(className, active && "text-purple-500")}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}
