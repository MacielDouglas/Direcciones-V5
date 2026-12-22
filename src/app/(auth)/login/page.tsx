"use client";

import * as React from "react";
import { authClient } from "@/lib/auth-client";
import { LoginForm } from "@/ui/components/auth/login-form";

export default function LoginPage() {
  const [isLoading, setIsLoading] = React.useState(false);

  const handleGoogleLogin = React.useCallback(async () => {
    setIsLoading(true);
    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });
      if (error) {
        console.error("Login error:", error);
        setIsLoading(false);
      }
      // Em caso de sucesso, o navegador é redirecionado para o Google.
    } catch (error) {
      console.error("Login error:", error);
      setIsLoading(false);
    }
  }, []);

  return <LoginForm onGoogleLogin={handleGoogleLogin} isLoading={isLoading} />;
}
