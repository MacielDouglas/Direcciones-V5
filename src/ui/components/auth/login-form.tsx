"use client";

import { cn } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/ui/components/ui/card";
import { GoogleAuthButton } from "./google-auth-button";

interface LoginFormProps {
  onGoogleLogin: () => Promise<void>;
  isLoading?: boolean;
  title?: string;
  description?: string;
  className?: string;
}

export function LoginForm({
  onGoogleLogin,
  isLoading = false,
  title = "Bem-vindo",
  description = "Faça login para continuar",
  className,
}: LoginFormProps) {
  return (
    <div className={cn("flex min-h-[80vh] flex-col items-center justify-center px-6", className)}>
      <div className="w-full max-w-sm space-y-8">
        {/* Logo / Branding */}
        <div className="flex flex-col items-center space-y-3">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-primary/10 shadow-lg shadow-primary/20">
            <svg
              className="h-10 w-10 text-primary"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              role="img"
              aria-label="Logo"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          <p className="text-center text-sm text-muted-foreground">{description}</p>
        </div>

        {/* Login Card */}
        <Card className="border-0 shadow-xl shadow-black/5">
          <CardHeader className="pb-4">
            <CardTitle className="text-center text-base font-medium">
              Escolha uma opção para continuar
            </CardTitle>
            <CardDescription className="text-center">
              Use sua conta Google para acessar
            </CardDescription>
          </CardHeader>
          <CardContent>
            <GoogleAuthButton onClick={onGoogleLogin} isLoading={isLoading} />
          </CardContent>
        </Card>

        {/* Terms */}
        <p className="text-center text-xs text-muted-foreground leading-relaxed">
          Ao continuar, você concorda com nossos{" "}
          <a href="/terms" className="underline underline-offset-2 hover:text-foreground">
            Termos de Uso
          </a>{" "}
          e{" "}
          <a href="/privacy" className="underline underline-offset-2 hover:text-foreground">
            Política de Privacidade
          </a>
          .
        </p>
      </div>
    </div>
  );
}
