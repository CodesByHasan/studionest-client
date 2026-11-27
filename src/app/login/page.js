"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Aperture, Loader2 } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  // Email and password login
  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const formData = new FormData(e.currentTarget);

      const email = formData.get("email").trim();
      const password = formData.get("password");

      const { error } = await authClient.signIn.email({
        email,
        password,
      });

      if (error) {
        toast.error(error.message || "Login failed.");
        return;
      }

      toast.success("Welcome back!");

      // Redirect to the requested page
      const callbackUrl = searchParams.get("callbackUrl");

      const redirectUrl =
        callbackUrl &&
        callbackUrl.startsWith("/") &&
        !callbackUrl.startsWith("//")
          ? callbackUrl
          : "/";

      router.push(redirectUrl);
      router.refresh();
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Google login
  const handleGoogleLogin = async () => {
    setGoogleLoading(true);

    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });

      if (error) {
        toast.error(error.message || "Google login failed.");
        setGoogleLoading(false);
      }
    } catch (error) {
      console.error("Google login error:", error);
      toast.error("Something went wrong. Please try again.");
      setGoogleLoading(false);
    }
  };

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-[#fbfaf7] px-4 py-16">
      <Card className="w-full max-w-md border-[#e8e3dc] bg-white shadow-sm">
        <CardHeader className="text-center">
          <Aperture className="mx-auto mb-3 size-10 text-[#a65a3c]" />

          <CardTitle className="text-3xl font-semibold text-[#252d42]">
            Welcome Back
          </CardTitle>

          <p className="text-sm text-muted-foreground">
            Sign in to continue creating.
          </p>
        </CardHeader>

        <CardContent>
          {/* Email and Password Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium">Email</label>

              <Input
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                disabled={loading || googleLoading}
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-medium">Password</label>

                <button
                  type="button"
                  onClick={() => toast.info("Password reset is not available yet.")}
                  className="text-xs font-medium text-[#a65a3c] hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              <Input
                name="password"
                type="password"
                placeholder="Enter your password"
                required
                disabled={loading || googleLoading}
              />
            </div>

            <Button
              type="submit"
              className="h-11 w-full bg-[#a65a3c] hover:bg-[#87472f]"
              disabled={loading || googleLoading}
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" />
                  Logging in...
                </>
              ) : (
                "Login"
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />

            <span className="text-xs text-muted-foreground">OR</span>

            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Google Login */}
          <Button
            type="button"
            variant="outline"
            className="h-11 w-full"
            onClick={handleGoogleLogin}
            disabled={loading || googleLoading}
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

          {/* Register Link */}
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="font-semibold text-[#a65a3c]">
              Register
            </Link>
          </p>
        </CardContent>
      </Card>
    </section>
  );
}

// Suspense handles useSearchParams during prerendering
export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[75vh] items-center justify-center bg-[#fbfaf7]">
          <Loader2 className="size-8 animate-spin text-[#a65a3c]" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
