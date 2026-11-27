import { cookies, headers } from "next/headers";
import { auth } from "./auth";
import { getTokenFromServer } from "./getTokenFromServer";

export const JWT_COOKIE = "studionest_jwt";

// Reuse the cached token until it is about to expire
const EXPIRY_BUFFER_SECONDS = 30;
const DEFAULT_MAX_AGE_SECONDS = 15 * 60;

// Only reads expiry and user id. The Express server verifies the signature.
const decodePayload = (token) => {
  try {
    return JSON.parse(
      Buffer.from(token.split(".")[1], "base64url").toString()
    );
  } catch {
    return null;
  }
};

export async function getJwtFromCookie() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const cookieStore = await cookies();

  // Logged-out users must never keep a token
  if (!session?.user) {
    cookieStore.delete(JWT_COOKIE);
    return null;
  }

  const now = Date.now() / 1000;
  const cachedToken = cookieStore.get(JWT_COOKIE)?.value;
  const cachedPayload = cachedToken ? decodePayload(cachedToken) : null;

  const isReusable =
    cachedPayload?.sub === session.user.id &&
    cachedPayload.exp - EXPIRY_BUFFER_SECONDS > now;

  if (isReusable) return cachedToken;

  // Mint a fresh token and store it in an HTTPOnly cookie
  const token = await getTokenFromServer();

  if (!token) return null;

  const { exp } = decodePayload(token) ?? {};

  cookieStore.set(JWT_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: exp ? Math.max(Math.floor(exp - now), 0) : DEFAULT_MAX_AGE_SECONDS,
  });

  return token;
}
