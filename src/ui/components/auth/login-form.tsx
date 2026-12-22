"use client";

import { cn } from "@/lib/utils";
import { Logo } from "@/ui/components/layout/logo";
import { ThemeToggle } from "@/ui/components/ui/theme-toggle";
import { GoogleAuthButton } from "./google-auth-button";

interface LoginFormProps {
  onGoogleLogin: () => Promise<void>;
  isLoading?: boolean;
  error?: string;
  className?: string;
}

export function LoginForm({ onGoogleLogin, isLoading = false, error, className }: LoginFormProps) {
  return (
    <div className={cn("flex min-h-dvh flex-col px-6 sm:px-4", className)}>
      <header className="flex justify-end pt-6 sm:pt-8">
        <ThemeToggle />
      </header>

      <main className="flex flex-1 flex-col justify-center py-6 sm:py-12">
        <div className="mx-auto w-full max-w-[380px]">
          <div aria-hidden="true" className="mb-6">
            <Logo size={112} />
          </div>

          <h1 className="text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-display">
            Direcciones
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            Aplicativo para gerenciar endereços e cartões da sua congregação — e um local para
            administrar reuniões.
          </p>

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
