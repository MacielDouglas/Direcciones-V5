import { Skeleton } from "@/ui/components/ui/skeleton";

/**
 * Fallback de navegação da rota /login (Suspense do Next).
 * Espelha o layout do LoginForm: tema, logo, marca, descrição e botão do Google.
 */
export default function LoginLoading() {
  return (
    <output aria-label="Carregando" className="flex min-h-dvh flex-col px-6 sm:px-4">
      <span className="sr-only">Carregando...</span>

      <header className="flex justify-end pt-6 sm:pt-8">
        <Skeleton className="h-9 w-9" />
      </header>

      <main className="flex flex-1 flex-col justify-center py-6 sm:py-12">
        <div className="mx-auto w-full max-w-[380px]" aria-hidden="true">
          <Skeleton className="mb-6 h-28 w-28 rounded-[10px]" />
          <Skeleton className="h-9 w-44" />
          <div className="mt-3 space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
          <Skeleton className="mt-10 h-12 w-full rounded-full sm:mt-10" />
          <div className="mt-8 space-y-2 sm:mt-10">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-3/5" />
          </div>
        </div>
      </main>
    </output>
  );
}
