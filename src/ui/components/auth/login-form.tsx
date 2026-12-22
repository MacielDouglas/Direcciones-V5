"use client";

import { cn } from "@/lib/utils";
import { Logo } from "@/ui/components/layout/logo";
import { ThemeToggle } from "@/ui/components/ui/theme-toggle";
import { GoogleAuthButton } from "./google-auth-button";

interface LoginFormProps {
  onGoogleLogin: () => Promise<void>;
  isLoading?: boolean;
  error?: string;
  title?: string;
  description?: string;
  className?: string;
}

export function LoginForm({
  onGoogleLogin,
  isLoading = false,
  error,
  title = "Bem-vindo de volta",
  description = "Entre para gerenciar seus endereços e tarjetas",
  className,
}: LoginFormProps) {
  return (
    <div className={cn("flex min-h-dvh flex-col px-6 sm:px-4", className)}>
      <header className="pt-6 sm:pt-8 flex items-center justify-between">
        <Logo className="shrink-0" />
        <ThemeToggle />
      </header>

      <main className="flex flex-1 flex-col justify-center py-6 sm:py-12">
        <div className="mx-auto w-full max-w-[380px]">
          <h1 className="text-[28px] font-extrabold leading-[1.15] tracking-[-0.03em] text-display">
            {title}
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">{description}</p>

          {error && (
            <p
              role="alert"
              className="mt-4 text-sm font-medium text-destructive"
              aria-live="polite"
            >
              {error}
            </p>
          )}

          <div className="mt-8 sm:mt-10">
            <GoogleAuthButton onClick={onGoogleLogin} isLoading={isLoading} />
          </div>

          <p className="mt-8 sm:mt-10 text-xs leading-relaxed text-muted-foreground">
            Ao continuar, você concorda com nossos{" "}
            <a
              href="/terms"
              className="underline underline-offset-2 hover:text-foreground active:text-foreground transition-colors"
            >
              Termos de Uso
            </a>{" "}
            e{" "}
            <a
              href="/privacy"
              className="underline underline-offset-2 hover:text-foreground active:text-foreground transition-colors"
            >
              Política de Privacidade
            </a>
            .
          </p>
        </div>
      </main>
    </div>
  );
}
