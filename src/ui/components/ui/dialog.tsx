"use client";

import { X } from "lucide-react";
import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

type DialogProps = React.HTMLAttributes<HTMLDivElement> & {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
};

const DialogContext = React.createContext<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
}>({ open: false, onOpenChange: () => {} });

type DialogIds = {
  titleId: string;
  descriptionId: string;
  markTitle: () => void;
  markDescription: () => void;
};

const DialogIdsContext = React.createContext<DialogIds | null>(null);

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Camada do dialog: portal, backdrop com blur, centralização do cartão,
 * Escape, trava de rolagem do body e ciclo de foco (Tab).
 * O cartão é um filho direto (`DialogContent`) — este componente não o renderiza.
 * Retorna `null` quando fechado.
 */
const Dialog = React.forwardRef<HTMLDivElement, DialogProps>(
  ({ open, children, onOpenChange, ...props }, ref) => {
    const [internalOpen, setInternalOpen] = React.useState(false);
    const [mounted, setMounted] = React.useState(false);
    const containerRef = React.useRef<HTMLDivElement | null>(null);
    const handleOpenChangeRef = React.useRef<(nextOpen: boolean) => void>(() => {});

    const isControlled = open !== undefined;
    const isOpen = isControlled ? !!open : internalOpen;

    const handleOpenChange = (nextOpen: boolean) => {
      if (!isControlled) {
        setInternalOpen(nextOpen);
      }
      onOpenChange?.(nextOpen);
    };
    handleOpenChangeRef.current = handleOpenChange;

    const setContainerRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        containerRef.current = node;
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref],
    );

    React.useEffect(() => {
      setMounted(true);
    }, []);

    React.useEffect(() => {
      if (!isOpen || !mounted) return;

      const previouslyFocused =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      const focusFrame = requestAnimationFrame(() => {
        containerRef.current?.querySelector<HTMLElement>('[role="dialog"]')?.focus();
      });

      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          event.stopPropagation();
          handleOpenChangeRef.current(false);
          return;
        }
        if (event.key !== "Tab") return;

        const card = containerRef.current?.querySelector<HTMLElement>('[role="dialog"]');
        if (!card) return;

        const focusables = Array.from(card.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
        if (focusables.length === 0) {
          event.preventDefault();
          card.focus();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        const activeInCard = active instanceof Node && card.contains(active);

        if (!activeInCard) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
          return;
        }
        if (event.shiftKey && (active === first || active === card)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      };

      const handleOutsidePointerDown = (event: PointerEvent) => {
        const card = containerRef.current?.querySelector<HTMLElement>('[role="dialog"]');
        if (card && !card.contains(event.target as Node)) {
          handleOpenChangeRef.current(false);
        }
      };

      document.addEventListener("keydown", handleKeyDown);
      document.addEventListener("pointerdown", handleOutsidePointerDown);

      return () => {
        cancelAnimationFrame(focusFrame);
        document.removeEventListener("keydown", handleKeyDown);
        document.removeEventListener("pointerdown", handleOutsidePointerDown);
        document.body.style.overflow = previousOverflow;
        previouslyFocused?.focus();
      };
    }, [isOpen, mounted]);

    if (!isOpen || !mounted) {
      return null;
    }

    return createPortal(
      <DialogContext.Provider value={{ open: true, onOpenChange: handleOpenChange }}>
        <div
          ref={setContainerRef}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          {...props}
        >
          <DialogOverlay />
          {children}
        </div>
      </DialogContext.Provider>,
      document.body,
    );
  },
);
Dialog.displayName = "Dialog";

const DialogTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ children, onClick, ...props }, ref) => {
  const { onOpenChange } = React.useContext(DialogContext);
  return (
    <button
      ref={ref}
      type="button"
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          onOpenChange(true);
        }
      }}
      {...props}
    >
      {children}
    </button>
  );
});
DialogTrigger.displayName = "DialogTrigger";

/**
 * Cartão do dialog: superfície sólida (legível sobre o backdrop),
 * centralizado pela camada `Dialog`, com rolagem própria em telas baixas
 * (rotação mobile). Renderiza um único botão de fechar (X).
 */
const DialogContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ children, className, ...props }, ref) => {
    const titleId = React.useId();
    const descriptionId = React.useId();
    const [hasTitle, setHasTitle] = React.useState(false);
    const [hasDescription, setHasDescription] = React.useState(false);

    const ids = React.useMemo<DialogIds>(
      () => ({
        titleId,
        descriptionId,
        markTitle: () => setHasTitle(true),
        markDescription: () => setHasDescription(true),
      }),
      [titleId, descriptionId],
    );

    return (
      <DialogIdsContext.Provider value={ids}>
        <div
          ref={ref}
          {...props}
          role="dialog"
          aria-modal="true"
          aria-labelledby={hasTitle ? titleId : undefined}
          aria-describedby={hasDescription ? descriptionId : undefined}
          tabIndex={-1}
          className={cn(
            "relative flex max-h-[88dvh] w-full flex-col gap-4 overflow-y-auto overscroll-contain rounded-lg bg-muted p-6 text-left shadow-card focus:outline-none sm:max-w-[420px]",
            className,
          )}
        >
          {children}
          <DialogClose />
        </div>
      </DialogIdsContext.Provider>
    );
  },
);
DialogContent.displayName = "DialogContent";

/**
 * Backdrop do dialog: escurece e borra o conteúdo de trás.
 * O fechamento ao clicar fora é tratado pela camada `Dialog`
 * (pointerdown no document), então o overlay é apenas visual.
 */
const DialogOverlay = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cn("absolute inset-0 bg-black/80 backdrop-blur-sm", className)}
        {...props}
      />
    );
  },
);
DialogOverlay.displayName = "DialogOverlay";

const DialogClose = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => {
  const { onOpenChange } = React.useContext(DialogContext);
  return (
    <button
      ref={ref}
      type="button"
      aria-label="Fechar"
      onClick={() => onOpenChange(false)}
      className={cn(
        "absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-full text-foreground/60 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className,
      )}
      {...props}
    >
      <X className="h-4 w-4" aria-hidden="true" />
    </button>
  );
});
DialogClose.displayName = "DialogClose";

type DialogHeaderProps = React.HTMLAttributes<HTMLDivElement>;

const DialogHeader = React.forwardRef<HTMLDivElement, DialogHeaderProps>(
  ({ className, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("flex flex-col space-y-1.5 text-left", className)} {...props} />
    );
  },
);
DialogHeader.displayName = "DialogHeader";

type DialogFooterProps = React.HTMLAttributes<HTMLDivElement>;

const DialogFooter = React.forwardRef<HTMLDivElement, DialogFooterProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
        {...props}
      />
    );
  },
);
DialogFooter.displayName = "DialogFooter";

type DialogTitleProps = React.HTMLAttributes<HTMLHeadingElement>;

const DialogTitle = React.forwardRef<HTMLHeadingElement, DialogTitleProps>(
  ({ className, ...props }, ref) => {
    const ids = React.useContext(DialogIdsContext);
    React.useEffect(() => {
      ids?.markTitle();
    }, [ids]);
    return (
      <h2
        ref={ref}
        {...props}
        id={ids?.titleId}
        className={cn("pr-12 text-lg font-semibold leading-none tracking-tight", className)}
      />
    );
  },
);
DialogTitle.displayName = "DialogTitle";

type DialogDescriptionProps = React.HTMLAttributes<HTMLParagraphElement>;

const DialogDescription = React.forwardRef<HTMLParagraphElement, DialogDescriptionProps>(
  ({ className, ...props }, ref) => {
    const ids = React.useContext(DialogIdsContext);
    React.useEffect(() => {
      ids?.markDescription();
    }, [ids]);
    return (
      <p
        ref={ref}
        {...props}
        id={ids?.descriptionId}
        className={cn("text-sm text-muted-foreground", className)}
      />
    );
  },
);
DialogDescription.displayName = "DialogDescription";

export {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
  DialogOverlay,
};
