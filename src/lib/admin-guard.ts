import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth, type Session } from "@/infrastructure/auth";

type SuperUserGuard = { ok: true; session: Session } | { ok: false; response: NextResponse };

/**
 * Exige sessão válida de um super user.
 * Use no início de qualquer handler da API de administração.
 */
export async function requireSuperUser(): Promise<SuperUserGuard> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session?.user) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Não autorizado" }, { status: 401 }),
    };
  }

  if (!session.user.isSuperUser) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Sem permissão" }, { status: 403 }),
    };
  }

  return { ok: true, session };
}
