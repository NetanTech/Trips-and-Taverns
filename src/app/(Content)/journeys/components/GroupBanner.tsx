import Link from "next/link";
import { Container } from "@/components/Container";
import { IconArrowRight } from "@/components/Icons";

export default function GroupBanner() {
  return (
    <Container className="pt-4 pb-20">
      <div className="flex flex-col gap-6 rounded-2xl bg-purple-900 px-6 py-7 text-white md:flex-row md:items-center md:justify-between md:px-10 md:py-8">
        <div className="max-w-[680px]">
          <p className="m-0 text-[10px] font-semibold uppercase tracking-[1.6px] text-white/55">
            Groups and MICE
          </p>
          <h2 className="m-0 mt-2 font-display text-[clamp(26px,3vw,34px)] leading-[1.15] font-medium tracking-[-0.5px]">
            Travelling as a company, association or large group?
          </h2>
          <p className="m-0 mt-2 text-sm leading-6 text-white/75">
            We arrange travel for meetings, incentives, conferences and events.
          </p>
        </div>
        <Link
          href="/groups"
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-medium text-ink"
        >
          Send a group enquiry
          <IconArrowRight size={16} />
        </Link>
      </div>
    </Container>
  );
}
