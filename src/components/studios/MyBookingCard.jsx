"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { apiRequest } from "@/lib/api";

import { Button } from "@/components/ui/button";

import {
  MapPin,
  CalendarDays,
  Clock,
  ImageIcon,
} from "lucide-react";

export default function MyBookingCard({ booking }) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const cancelBooking = async () => {
    if (loading) return;

    setLoading(true);

    try {
      await apiRequest(
        `/api/bookings/${booking._id}/cancel`,
        {
          method: "PATCH",
        }
      );

      toast.success("Booking cancelled successfully.");

      router.refresh();
    } catch (error) {
      toast.error(error.message || "Unable to cancel booking.");
    } finally {
      setLoading(false);
    }
  };

  const statusStyles = {
    Pending: "bg-amber-100 text-amber-700",
    Confirmed: "bg-green-100 text-green-700",
    Completed: "bg-blue-100 text-blue-700",
    Cancelled: "bg-red-100 text-red-700",
  };

  const startDate = new Date(booking.startAt);
  const endDate = new Date(booking.endAt);

  const duration =
    booking.duration ??
    (endDate - startDate) / (1000 * 60 * 60);

  return (
    <article className="overflow-hidden rounded-xl border border-[#e8e3dc] bg-white">
      <div className="grid sm:grid-cols-[200px_1fr]">
        {/* Studio Image */}
        <div className="relative min-h-48 bg-[#f3f0eb]">
          {booking.studioImage ? (
            <img
              src={booking.studioImage}
              alt={booking.studioTitle || "Studio"}
              className="h-full min-h-48 w-full object-cover"
            />
          ) : (
            <div className="flex min-h-48 items-center justify-center text-[#a69b8e]">
              <ImageIcon className="size-10" />
            </div>
          )}
        </div>

        {/* Booking Details */}
        <div className="p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-[#252d42]">
                {booking.studioTitle}
              </h2>

              <span
                className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                  statusStyles[booking.status] ||
                  "bg-gray-100 text-gray-700"
                }`}
              >
                {booking.status}
              </span>
            </div>

            <p className="text-lg font-bold text-[#a65a3c]">
              ${Number(booking.totalAmount).toFixed(2)}
            </p>
          </div>

          <div className="mt-4 space-y-3 text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <MapPin className="size-4" />
              {booking.location || "Location unavailable"}
            </p>

            <p className="flex items-center gap-2">
              <CalendarDays className="size-4" />
              {startDate.toLocaleString()}
            </p>

            <p className="flex items-center gap-2">
              <Clock className="size-4" />
              {startDate.toLocaleTimeString()} —{" "}
              {endDate.toLocaleTimeString()}
            </p>

            <p>
              Duration: {duration} hours
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
            <p className="text-sm text-muted-foreground">
              ${Number(booking.hourlyRate).toFixed(2)} / hour
            </p>

            {booking.status === "Pending" && (
              <Button
                variant="destructive"
                size="sm"
                onClick={cancelBooking}
                disabled={loading}
              >
                {loading ? "Cancelling..." : "Cancel Booking"}
              </Button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

