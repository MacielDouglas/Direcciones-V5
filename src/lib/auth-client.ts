import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient();

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

/**
 * Estado da sessão no cliente (equivalente ao `useSession` do NextAuth).
 * `data` contém `{ user, session }` quando autenticado.
 */
export function useAuth() {
  const { data, isPending } = authClient.useSession();
  const status: AuthStatus = isPending ? "loading" : data ? "authenticated" : "unauthenticated";
  return { session: data, status };
}
