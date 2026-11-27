"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Aperture, Loader2 } from "lucide-react";

const validatePassword = (password) => {
  if (!/[A-Z]/.test(password)) {
    return "Password must have an uppercase letter.";
  }

  if (!/[a-z]/.test(password)) {
    return "Password must have a lowercase letter.";
  }

  if (password.length < 6) {
    return "Password must be at least 6 characters.";
  }

  return "";
};

export default function RegisterPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  // Email and password registration
  const handleRegister = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const image = formData.get("image").trim();
    const password = formData.get("password");

    if (!name) {
      toast.error("Please enter your name.");
      return;
    }

    const error = validatePassword(password);

    if (error) {
      setPasswordError(error);
      toast.error(error);
      return;
    }

    setLoading(true);

    try {
      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
        ...(image && { image }),
      });

      if (error) {
        toast.error(error.message || "Registration failed.");
        return;
      }

      toast.success("Account created successfully!");

      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error("Registration error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Google registration
  const handleGoogleRegister = async () => {
    setGoogleLoading(true);

    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });

      if (error) {
        toast.error(error.message || "Google sign up failed.");
        setGoogleLoading(false);
      }
    } catch (error) {
      console.error("Google register error:", error);
      toast.error("Something went wrong. Please try again.");
      setGoogleLoading(false);
    }
  };

  const isBusy = loading || googleLoading;

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-[#fbfaf7] px-4 py-16">
      <Card className="w-full max-w-md border-[#e8e3dc] bg-white shadow-sm">
        <CardHeader className="text-center">
          <Aperture className="mx-auto mb-3 size-10 text-[#a65a3c]" />

          <CardTitle className="text-3xl font-semibold text-[#252d42]">
            Create Account
          </CardTitle>

          <p className="text-sm text-muted-foreground">
            Join the StudioNest creative community.
          </p>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Full Name
              </label>

              <Input
                name="name"
                placeholder="Your name"
                required
                disabled={isBusy}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Email</label>

              <Input
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                disabled={isBusy}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Photo URL (Optional)
              </label>

              <Input
                name="image"
                type="url"
                placeholder="https://..."
                disabled={isBusy}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Password
              </label>

              <Input
                name="password"
                type="password"
                placeholder="Create a password"
                required
                disabled={isBusy}
                aria-invalid={Boolean(passwordError)}
                onChange={() => setPasswordError("")}
              />

              {passwordError ? (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {passwordError}
                </p>
              ) : (
                <p className="mt-1 text-xs text-muted-foreground">
                  At least 6 characters, one uppercase and one lowercase
                  letter.
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="h-11 w-full bg-[#a65a3c] hover:bg-[#87472f]"
              disabled={isBusy}
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" />
                  Creating Account...
                </>
              ) : (
                "Create Account"
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />

            <span className="text-xs text-muted-foreground">OR</span>

            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Google Registration */}
          <Button
            type="button"
            variant="outline"
            className="h-11 w-full"
            onClick={handleGoogleRegister}
            disabled={isBusy}
          >
            {googleLoading ? (
              <>
                <Loader2 className="animate-spin" />
                Connecting...
              </>
            ) : (
              <>
                <img
                  src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                  alt="Google"
                  className="size-5"
                />
                Continue with Google
              </>
            )}
          </Button>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already registered?{" "}
            <Link href="/login" className="font-semibold text-[#a65a3c]">
              Login
            </Link>
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
