"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { LoginForm } from "@/ui/components/auth/login-form";

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);

  const handleGoogleLogin = React.useCallback(async () => {
    setIsLoading(true);
    try {
      await signIn("google", { callbackUrl: "/" });
    } catch (error) {
      console.error("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="flex min-h-dvh flex-col">
      <main className="flex-1">
        <LoginForm
          onGoogleLogin={handleGoogleLogin}
          isLoading={isLoading}
          title="Direcciones"
          description="Gerencie seus endereços e tarjetas"
        />
      </main>
    </div>
  );
}
