import Link from "next/link";
import { Container } from "./Container";

type Crumb = { label: string; to?: string };

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <Container
      as="nav"
      className="flex flex-wrap items-center gap-1 py-6 pb-2.5 max-md:py-4 max-md:pb-2"
      aria-label="Breadcrumb"
    >
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <span
            key={`${item.label}-${i}`}
            className="inline-flex items-center gap-1 text-lg font-medium leading-7 tracking-[-0.36px] text-muted-3 max-md:text-[15px] max-md:leading-[22px]"
          >
            {i > 0 && (
              <img
                className="h-6 w-6 -rotate-90"
                src="/assets/icon-chevron.svg"
                alt=""
                width={24}
                height={24}
              />
            )}
            {last || !item.to ? (
              <span className={last ? "text-black" : undefined}>{item.label}</span>
            ) : (
              <Link href={item.to}>{item.label}</Link>
            )}
          </span>
        );
      })}
    </Container>
  );
}
