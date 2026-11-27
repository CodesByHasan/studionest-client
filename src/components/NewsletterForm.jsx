"use client";

import { toast } from "sonner";
import { ArrowUpRight } from "lucide-react";

export default function NewsletterForm() {
  const handleSubscribe = (e) => {
    e.preventDefault();

    const email = new FormData(e.currentTarget).get("email").trim();

    if (!email) {
      toast.error("Please enter your email address.");
      return;
    }

    toast.success("Thanks for subscribing!");
    e.currentTarget.reset();
  };

  return (
    <form
      onSubmit={handleSubscribe}
      className="mt-4 flex h-10 w-full max-w-[330px] items-center overflow-hidden rounded-md border border-white/15 bg-white/[0.08] transition-colors focus-within:border-blue-400/70"
    >
      <input
        name="email"
        type="email"
        placeholder="Enter your email"
        aria-label="Email address"
        required
        className="h-full min-w-0 flex-1 bg-transparent px-3 text-xs text-white outline-none placeholder:text-slate-400"
      />

      <button
        type="submit"
        aria-label="Subscribe"
        className="flex h-full items-center justify-center bg-blue-400 px-4 text-[#19243a] transition-colors hover:bg-blue-300"
      >
        <ArrowUpRight className="size-[18px]" />
      </button>
    </form>
  );
}
