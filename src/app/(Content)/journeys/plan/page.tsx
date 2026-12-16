import type { Metadata } from "next";
import { Container } from "@/components/Container";
import PlanForm from "./components/PlanForm";

export const metadata: Metadata = {
  title: "Plan a trip · Trips & Taverns",
  description:
    "Tell us who is travelling and when. We come back with a plan and a quote.",
};

type Props = {
  searchParams: Promise<{ where?: string; trip?: string }>;
};

export default async function Page({ searchParams }: Props) {
  const query = await searchParams;

  return (
    <div className="bg-marble-100">
      <Container className="grid items-start gap-10 py-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:py-16">
        <div>
          <p className="section-kicker">Plan a trip</p>
          <h1 className="m-0 mt-4 max-w-[460px] font-display text-[clamp(40px,5vw,60px)] leading-[1.05] font-medium tracking-[-1.4px]">
            Tell us where you want to go.
          </h1>
          <p className="m-0 mt-4 max-w-[420px] text-base leading-7 text-muted">
            Pick any place our goods come from. Tell us who is travelling and
            when, and we will come back with a plan and a quote, arranged with
            local partners and operators.
          </p>
          <img
            src="/assets/story-hero.webp"
            alt=""
            className="mt-8 aspect-[4/3] w-full max-w-[420px] rounded-2xl object-cover"
          />
          <ol className="mt-8 flex max-w-[420px] flex-col">
            {[
              ["Tell us the basics", "Destination, travellers, rough dates."],
              ["We plan it with local partners", "A day-by-day plan and a quote, by email."],
              ["Confirm when you are ready", "Book, adjust, or simply ask more questions."],
            ].map(([title, body], index) => (
              <li key={title} className="border-t border-stroke py-4">
                <p className="m-0 text-sm font-medium text-purple-600">
                  {index + 1}. {title}
                </p>
                <p className="m-0 mt-1 text-sm text-muted">{body}</p>
              </li>
            ))}
          </ol>
        </div>
        <PlanForm where={query.where} trip={query.trip} />
      </Container>
    </div>
  );
}
