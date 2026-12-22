import { Skeleton } from "@/ui/components/ui/skeleton";

/**
 * Fallback de navegação da rota /welcome/create-organization (Suspense do Next).
 * Espelha o layout: marca, título, campo de token e formulário de criação.
 */
export default function CreateOrganizationLoading() {
  return (
    <output aria-label="Carregando" className="flex min-h-dvh flex-col px-4 py-6 sm:px-6 sm:py-12">
      <span className="sr-only">Carregando...</span>

      <div className="mx-auto w-full max-w-[380px]" aria-hidden="true">
        <header>
          <Skeleton className="mb-2 h-8 w-8 rounded-[10px]" />
          <Skeleton className="mt-4 h-8 w-48" />
          <p className="mt-2.5 text-sm leading-relaxed">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </p>
        </header>

        <section className="mt-8">
          <Skeleton className="mb-2 h-4 w-32" />
          <Skeleton className="h-14 w-full rounded-full" />
          <Skeleton className="mt-2 h-3 w-44" />

          <div className="mt-8 space-y-4">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-12 w-full rounded-full" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-12 w-full rounded-full" />
            <div className="flex gap-3 pt-1">
              <Skeleton className="h-12 w-full rounded-full" />
              <Skeleton className="h-12 w-full rounded-full" />
            </div>
          </div>
        </section>
      </div>
    </output>
  );
}
