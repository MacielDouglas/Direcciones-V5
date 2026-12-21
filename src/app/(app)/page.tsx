"use client";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import * as React from "react";

export default function HomePage() {
  const { status } = useSession();
  const router = useRouter();
  const [checked, setChecked] = React.useState(false);

  React.useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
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
            // User has an organization, redirect to it
            router.push(`/${data.organization.slug}`);
          } else {
            // User has no organization, redirect to welcome
            router.push("/welcome");
          }
        } else {
          router.push("/welcome");
        }
      } catch {
        router.push("/welcome");
      } finally {
        setChecked(true);
      }
    }

    checkOrganization();
  }, [status, checked, router]);

  // Show loading while checking
  return (
    <div className="flex min-h-dvh items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
    </div>
  );
}
