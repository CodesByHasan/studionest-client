"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Star } from "lucide-react";

import { apiRequest } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function ReviewSection({
  studioId,
  reviews,
  isLoggedIn,
  isHost,
}) {
  const router = useRouter();

  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const form = e.currentTarget;
    const comment = new FormData(form).get("comment").trim();

    if (!comment) {
      toast.error("Please write a short review.");
      return;
    }

    setLoading(true);

    try {
      await apiRequest(`/api/studios/${studioId}/reviews`, {
        method: "POST",
        body: JSON.stringify({ rating, comment }),
      });

      toast.success("Review submitted successfully!");
      form.reset();
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Unable to submit review.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8">
      <h2 className="text-xl font-semibold text-[#252d42]">
        Reviews ({reviews.length})
      </h2>

      {/* Review form */}
      <div className="mt-4 rounded-xl border bg-white p-5">
        {!isLoggedIn ? (
          <p className="text-sm text-muted-foreground">
            <Link href="/login" className="font-semibold text-[#a65a3c]">
              Login
            </Link>{" "}
            to share your experience.
          </p>
        ) : isHost ? (
          <p className="text-sm text-muted-foreground">
            You cannot review your own studio.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setRating(value)}
                  aria-label={`${value} star${value > 1 ? "s" : ""}`}
                >
                  <Star
                    className={`size-6 ${
                      value <= rating
                        ? "fill-amber-400 text-amber-400"
                        : "text-muted-foreground"
                    }`}
                  />
                </button>
              ))}
            </div>

            <Textarea
              name="comment"
              rows={3}
              placeholder="Tell others about your experience..."
              required
              disabled={loading}
            />

            <Button
              type="submit"
              disabled={loading}
              className="bg-[#a65a3c] hover:bg-[#87472f]"
            >
              {loading ? "Submitting..." : "Submit Review"}
            </Button>
          </form>
        )}
      </div>

      {/* Review list */}
      {reviews.length ? (
        <div className="mt-4 space-y-4">
          {reviews.map((review) => (
            <article
              key={review._id}
              className="rounded-xl border bg-white p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-full bg-[#a65a3c]/10 text-sm font-semibold text-[#a65a3c]">
                    {review.userName.charAt(0).toUpperCase()}
                  </span>

                  <div>
                    <p className="text-sm font-semibold">{review.userName}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <span className="flex items-center gap-1 text-sm font-semibold">
                  <Star className="size-4 fill-amber-400 text-amber-400" />
                  {review.rating}
                </span>
              </div>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {review.comment}
              </p>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-4 rounded-xl border bg-white p-8 text-center text-sm text-muted-foreground">
          No reviews yet. Be the first to review this studio.
        </p>
      )}
    </div>
  );
}
