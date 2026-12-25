"use client";

import { organizationClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  plugins: [organizationClient()],
});

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

export function useAuth() {
  const { data, isPending } = authClient.useSession();
  const status: AuthStatus = isPending ? "loading" : data ? "authenticated" : "unauthenticated";
  return { session: data, status };
}
