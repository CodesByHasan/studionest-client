import Link from "next/link";
import { ArrowUpRight, CalendarCheck, Clapperboard, Clock, Search } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Discover Spaces",
    description:
      "Browse studios by category, location and the amenities your project needs.",
  },
  {
    number: "02",
    icon: Clock,
    title: "Select Shoot Hours",
    description:
      "Pick your start time and duration, and see the total cost before you book.",
  },
  {
    number: "03",
    icon: CalendarCheck,
    title: "Book Instantly",
    description:
      "Send your booking request in one step and track it from your dashboard.",
  },
  {
    number: "04",
    icon: Clapperboard,
    title: "Create & Produce",
    description:
      "Arrive at your space and focus on bringing your creative vision to life.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 bg-[#f5f3ed] px-5 py-20 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a65a3c]">
              THE PROCESS
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#252d42] sm:text-4xl">
              How Booking Works
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              From finding a space to making something, in four simple steps.
            </p>
          </div>

          <Link
            href="/studios"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#a65a3c]"
          >
            Explore studios
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ number, icon: Icon, title, description }) => (
            <article
              key={number}
              className="rounded-xl border border-[#e8e3dc] bg-white p-6"
            >
              <div className="mb-6 flex items-center justify-between">
                <Icon className="size-8 text-[#a65a3c]" />
                <span className="font-mono text-sm text-[#a65a3c]">{number}</span>
              </div>

              <h3 className="font-semibold text-[#252d42]">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
