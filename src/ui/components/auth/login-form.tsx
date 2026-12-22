"use client";

import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/ui/components/ui/theme-toggle";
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
  title = "Bem-vindo de volta",
  description = "Entre para gerenciar seus endereços e tarjetas",
  className,
}: LoginFormProps) {
  return (
    <div className={cn("flex min-h-dvh flex-col px-6", className)}>
      <header className="pt-8 flex items-center justify-between">
        <span className="text-lg font-extrabold tracking-tight text-display">Direcciones</span>
        <ThemeToggle />
      </header>

      <main className="flex flex-1 flex-col justify-center py-12">
        <div className="mx-auto w-full max-w-[380px]">
          <h1 className="text-[28px] font-extrabold leading-[1.15] tracking-[-0.03em] text-display">
            {title}
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">{description}</p>

          <div className="mt-8">
            <GoogleAuthButton onClick={onGoogleLogin} isLoading={isLoading} />
          </div>

          <p className="mt-8 text-xs leading-relaxed text-muted-foreground">
            Ao continuar, você concorda com nossos{" "}
            <a
              href="/terms"
              className="underline underline-offset-2 hover:text-foreground transition-colors"
            >
              Termos de Uso
            </a>{" "}
            e{" "}
            <a
              href="/privacy"
              className="underline underline-offset-2 hover:text-foreground transition-colors"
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
