import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Headset, ShieldCheck, Wrench } from "lucide-react";

const guarantees = [
  {
    icon: ShieldCheck,
    title: "Liability Protection",
    description:
      "Clear liability terms on every booking give hosts and creators peace of mind.",
  },
  {
    icon: BadgeCheck,
    title: "Verified Profiles",
    description:
      "Hosts and creators use registered accounts, keeping the community trustworthy.",
  },
  {
    icon: Wrench,
    title: "Equipment Safety",
    description:
      "Security deposits and listed equipment details help protect gear and property.",
  },
  {
    icon: Headset,
    title: "24/7 Host Support",
    description:
      "Our support team is available around the clock for bookings and questions.",
  },
];

export default function HostGuarantee() {
  return (
    <section className="bg-[#fbfaf7] px-5 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a65a3c]">
              HOST GUARANTEE
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#252d42] sm:text-4xl">
              Host Guarantee & Creator Support
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Share and book creative spaces with confidence.
            </p>
          </div>

          <Link
            href="/add-studio"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#a65a3c]"
          >
            Become a host
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {guarantees.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="rounded-xl border border-[#e8e3dc] bg-white p-6"
            >
              <Icon className="mb-5 size-8 text-[#a65a3c]" />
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
