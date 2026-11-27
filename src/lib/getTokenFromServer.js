import { headers } from "next/headers";
import { auth } from "./auth";

export const getTokenFromServer = async () => {
  try {
    const result = await auth.api.getToken({
      headers: await headers(),
    });

    return result?.token;
  } catch {
    // No valid Better Auth session cookie
    return null;
  }
};
