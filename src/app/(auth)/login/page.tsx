"use client";

import * as React from "react";
import { authClient } from "@/lib/auth-client";
import { LoginForm } from "@/ui/components/auth/login-form";

export default function LoginPage() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  const handleGoogleLogin = React.useCallback(async () => {
    setIsLoading(true);
    setError("");
    try {
      const { error: authError } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });
      if (authError) {
        console.error("Login error:", authError);
        setError("Não foi possível entrar com o Google. Tente novamente.");
        setIsLoading(false);
      }
      // Em caso de sucesso, o navegador é redirecionado para o Google.
    } catch {
      setError("Não foi possível entrar com o Google. Tente novamente.");
      setIsLoading(false);
    }
  }, []);

  return <LoginForm onGoogleLogin={handleGoogleLogin} isLoading={isLoading} error={error} />;
}
