import { Skeleton } from "@/ui/components/ui/skeleton";

/**
 * Fallback de navegação da rota /welcome (Suspense do Next).
 * Espelha o layout inicial da WelcomePage: marca, título e campo de token.
 */
export default function WelcomeLoading() {
  return (
    <output aria-label="Carregando" className="flex min-h-dvh flex-col px-4 py-6 sm:px-6 sm:py-12">
      <span className="sr-only">Carregando...</span>

      <div className="mx-auto w-full max-w-[380px]" aria-hidden="true">
        <header>
          <Skeleton className="mb-2 h-8 w-8 rounded-[10px]" />
          <Skeleton className="mt-4 h-8 w-64" />
          <div className="mt-2.5 space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/5" />
          </div>
        </header>

        <section className="mt-8">
          <Skeleton className="mb-2 h-4 w-32" />
          <Skeleton className="h-14 w-full rounded-full" />
          <Skeleton className="mt-2 h-3 w-44" />
          <Skeleton className="mt-5 h-12 w-full rounded-full" />
        </section>
      </div>
    </output>
  );
}
