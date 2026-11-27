"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { apiRequest } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import {
  CalendarDays,
  Clock,
  ArrowRight,
  Loader2,
} from "lucide-react";

const getLocalDateTime = () => {
  const date = new Date();
  date.setHours(date.getHours() + 1, 0, 0, 0);
  const offset = date.getTimezoneOffset() * 60000;

  return new Date(date.getTime() - offset)
    .toISOString()
    .slice(0, 16);
};

export default function BookingModal({ studio, label = "Book Studio Now" }) {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  const [session, setSession] = useState(null);
  const [sessionLoading, setSessionLoading] = useState(true);

  const [loading, setLoading] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [startAt, setStartAt] = useState("");
  const [duration, setDuration] = useState("2");

  // Check authentication session
  useEffect(() => {
    let mounted = true;

    const checkSession = async () => {
      try {
        const { data } = await authClient.getSession();

        if (mounted) {
          setSession(data);
        }
      } catch (error) {
        console.error("Session error:", error);
      } finally {
        if (mounted) {
          setSessionLoading(false);
        }
      }
    };

    checkSession();

    return () => {
      mounted = false;
    };
  }, []);

  const hourlyRate = Number(studio?.hourlyRate);
  const selectedDuration = Number(duration);

  const endAt =
    startAt && selectedDuration > 0
      ? new Date(
          new Date(startAt).getTime() +
            selectedDuration * 60 * 60 * 1000
        )
      : null;

  const estimatedTotal = hourlyRate * selectedDuration;

  // Book button
  const handleBookClick = () => {
    if (sessionLoading) return;

    if (!session?.user) {
      setLoginOpen(true);
      return;
    }

    setOpen(true);
  };

  // Email login
  const handleEmailLogin = async (e) => {
    e.preventDefault();

    if (loginLoading || googleLoading) return;

    setLoginLoading(true);

    try {
      const { error } = await authClient.signIn.email({
        email: email.trim(),
        password,
      });

      if (error) {
        toast.error(error.message || "Login failed.");
        return;
      }

      const { data } = await authClient.getSession();

      setSession(data);
      setLoginOpen(false);

      toast.success("Welcome back!");

      setOpen(true);
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoginLoading(false);
    }
  };

  // Google login
  const handleGoogleLogin = async () => {
    if (loginLoading || googleLoading) return;

    setGoogleLoading(true);

    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: `/studios/${studio._id}`,
      });
    } catch (error) {
      console.error("Google login error:", error);
      toast.error("Google login failed. Please try again.");
      setGoogleLoading(false);
    }
  };

  // Booking submission
  const handleBooking = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (
      !studio?._id ||
      !Number.isFinite(hourlyRate) ||
      hourlyRate <= 0
    ) {
      toast.error("Invalid studio information.");
      return;
    }

    const startDate = new Date(startAt);

    if (
      !startAt ||
      Number.isNaN(startDate.getTime()) ||
      startDate <= new Date()
    ) {
      toast.error("Please select a valid future start time.");
      return;
    }

    if (
      !Number.isInteger(selectedDuration) ||
      selectedDuration < 1 ||
      selectedDuration > 12
    ) {
      toast.error("Please select a valid booking duration.");
      return;
    }

    const endDate = endAt;

    setLoading(true);

    try {
      // Check availability
      const availabilityResponse = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/bookings/check-availability`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            studioId: studio._id,
            startAt: startDate.toISOString(),
            endAt: endDate.toISOString(),
          }),
        }
      );

      const availability = await availabilityResponse.json();

      if (!availabilityResponse.ok || !availability.available) {
        throw new Error(
          availability.msg ||
            "This studio is unavailable for the selected time."
        );
      }

      // Submit booking
      await apiRequest("/api/bookings", {
        method: "POST",
        body: JSON.stringify({
          studioId: studio._id,
          startAt: startDate.toISOString(),
          endAt: endDate.toISOString(),
        }),
      });

      toast.success("Booking request submitted successfully!");

      setStartAt("");
      setDuration("2");
      setOpen(false);

      router.push("/my-bookings");
      router.refresh();
    } catch (error) {
      console.error("Booking error:", error);

      toast.error(
        error.message || "Booking failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Book Studio Button */}
      <Button
        type="button"
        onClick={handleBookClick}
        disabled={sessionLoading}
        className="bg-[#a65a3c] text-white hover:bg-[#87472f]"
      >
        {sessionLoading ? (
          <>
            <Loader2 className="mr-2 size-4 animate-spin" />
            Checking...
          </>
        ) : (
          <>
            {label}
            <ArrowRight className="ml-2 size-4" />
          </>
        )}
      </Button>

      {/* Login Dialog */}
      <Dialog
        open={loginOpen}
        onOpenChange={(value) => {
          if (!loginLoading && !googleLoading) {
            setLoginOpen(value);
          }
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl text-[#252d42]">
              Login Required
            </DialogTitle>

            <DialogDescription>
              Sign in to book {studio?.title}.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Email
              </label>

              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                disabled={loginLoading || googleLoading}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Password
              </label>

              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                disabled={loginLoading || googleLoading}
              />
            </div>

            <Button
              type="submit"
              disabled={loginLoading || googleLoading}
              className="h-11 w-full bg-[#a65a3c] hover:bg-[#87472f]"
            >
              {loginLoading ? (
                <>
                  <Loader2 className="animate-spin" />
                  Logging in...
                </>
              ) : (
                "Login"
              )}
            </Button>
          </form>

          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">OR</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <Button
            type="button"
            variant="outline"
            className="h-11 w-full"
            onClick={handleGoogleLogin}
            disabled={loginLoading || googleLoading}
          >
            {googleLoading ? (
              <Loader2 className="animate-spin" />
            ) : (
              <img
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                alt="Google"
                className="size-5"
              />
            )}
            Continue with Google
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <button
              type="button"
              className="font-semibold text-[#a65a3c] hover:underline"
              onClick={() => {
                router.push("/register");
              }}
            >
              Register
            </button>
          </p>
        </DialogContent>
      </Dialog>

      {/* Existing Booking Dialog */}
      <Dialog
        open={open}
        onOpenChange={(value) => {
          if (!loading) setOpen(value);
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl text-[#252d42]">
              Book {studio?.title}
            </DialogTitle>

            <DialogDescription>
              Choose your preferred date and booking duration.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleBooking} className="space-y-5">
            {/* Start date and time */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium">
                <CalendarDays className="size-4 text-[#a65a3c]" />
                Booking Date & Start Time
              </label>

              <input
                type="datetime-local"
                value={startAt}
                onChange={(e) => setStartAt(e.target.value)}
                min={getLocalDateTime()}
                step="900"
                required
                disabled={loading}
                className="h-11 w-full rounded-lg border bg-white px-3 text-sm"
              />
            </div>

            {/* Duration */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium">
                <Clock className="size-4 text-[#a65a3c]" />
                Booking Duration
              </label>

              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                disabled={loading}
                className="h-11 w-full rounded-lg border bg-white px-3 text-sm"
              >
                {Array.from({ length: 12 }, (_, i) => i + 1).map(
                  (hour) => (
                    <option key={hour} value={hour}>
                      {hour} {hour === 1 ? "Hour" : "Hours"}
                    </option>
                  )
                )}
              </select>
            </div>

            {/* Price summary */}
            <div className="rounded-xl bg-[#fbfaf7] p-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  Hourly Rate
                </span>

                <span className="font-medium">
                  ${hourlyRate.toFixed(2)}
                </span>
              </div>

              <div className="mt-2 flex justify-between text-sm">
                <span className="text-muted-foreground">
                  Duration
                </span>

                <span className="font-medium">
                  {selectedDuration} hours
                </span>
              </div>

              <div className="mt-3 flex justify-between border-t pt-3">
                <span className="font-semibold text-[#252d42]">
                  Estimated Total
                </span>

                <span className="text-lg font-bold text-[#a65a3c]">
                  ${estimatedTotal.toFixed(2)}
                </span>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="h-11 w-full bg-[#a65a3c] hover:bg-[#87472f]"
            >
              {loading ? "Submitting..." : "Confirm Booking Request"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}



