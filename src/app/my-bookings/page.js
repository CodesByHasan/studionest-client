import { auth } from "@/lib/auth";
import { headers } from "next/headers";

import { getTokenFromServer } from "@/lib/getTokenFromServer";

import MyBookingCard from "@/components/studios/MyBookingCard";

import Link from "next/link";
import { redirect } from "next/navigation";

import { CalendarDays } from "lucide-react";

export default async function MyBookingsPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  const token = await getTokenFromServer();

  if (!token) {
    redirect("/login");
  }

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/bookings/my-bookings`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  if (response.status === 401) {
    redirect("/login");
  }

  const bookings = response.ok
    ? await response.json()
    : [];

  return (
    <section className="min-h-screen bg-[#fbfaf7] px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Page Heading */}
        <div className="mb-10">
          <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#a65a3c]">
            YOUR RESERVATIONS
          </p>

          <h1 className="text-3xl font-semibold text-[#252d42]">
            My Bookings
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Track and manage your studio reservations.
          </p>
        </div>

        {/* Booking List */}
        {bookings.length > 0 ? (
          <div className="space-y-5">
            {bookings.map((booking) => (
              <MyBookingCard
                key={booking._id}
                booking={booking}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-[#e8e3dc] bg-white px-5 py-20 text-center">

            <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-[#a65a3c]/10 text-[#a65a3c]">
              <CalendarDays className="size-8" />
            </div>

            <h2 className="text-xl font-semibold text-[#252d42]">
              No bookings yet
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Discover a creative space for your next project.
            </p>

            <Link
              href="/studios"
              className="mt-6 inline-block rounded-lg bg-[#a65a3c] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#87472f]"
            >
              Explore Studios
            </Link>
          </div>
        )}

      </div>
    </section>
  );
}

