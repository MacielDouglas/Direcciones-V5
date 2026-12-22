"use client";

import { useRouter } from "next/navigation";
import * as React from "react";
import { useAuth } from "@/lib/auth-client";

/**
 * Pós-login: verifica se o usuário pertence a uma organização.
 * Sim → home da organização (/[slug]). Não → /welcome.
 */
export default function HomePage() {
  const { status } = useAuth();
  const router = useRouter();
  const [checked, setChecked] = React.useState(false);

  React.useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
    }
  }, [status, router]);

  React.useEffect(() => {
    if (status !== "authenticated" || checked) return;

    async function checkOrganization() {
      try {
        const response = await fetch("/api/organizations/current");
        if (response.ok) {
          const data = await response.json();
          if (data.organization) {
            router.replace(`/${data.organization.slug}`);
          } else {
            router.replace("/welcome");
          }
        } else {
          router.replace("/welcome");
        }
      } catch {
        router.replace("/welcome");
      } finally {
        setChecked(true);
      }
    }

    checkOrganization();
  }, [status, checked, router]);

  return (
    <output
      className="flex min-h-dvh items-center justify-center"
      aria-label="Verificando organização"
    >
      <div className="h-5 w-5 animate-spin rounded-full border-2 border-foreground border-t-transparent" />
      <span className="sr-only">Verificando sua organização...</span>
    </output>
  );
}
