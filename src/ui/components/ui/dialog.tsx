"use client";

import { X } from "lucide-react";
import * as React from "react";
import { cn } from "@/lib/utils";

const DIALOG_DEFAULT = "fixed inset-0 z-50 flex items-center justify-center";
const DIALOG_BACKDROP = "fixed inset-0 z-50 bg-black/80";

type DialogProps = React.HTMLAttributes<HTMLDivElement> & {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
};

const Dialog = React.forwardRef<HTMLDivElement, DialogProps>(
  ({ open, children, onOpenChange, ...props }, ref) => {
    const [internalOpen, setInternalOpen] = React.useState(false);
    const isControlled = open !== undefined;
    const isOpen = isControlled ? !!open : internalOpen;

    const handleOpenChange = (nextOpen: boolean) => {
      if (!isControlled) {
        setInternalOpen(nextOpen);
      }
      onOpenChange?.(nextOpen);
    };

    // Fechado → não renderiza nada (overlay nem conteúdo).
    if (!isOpen) {
      return null;
    }

    return (
      <DialogContext.Provider value={{ open: true, onOpenChange: handleOpenChange }}>
        <DialogOverlay />
        <DialogContent ref={ref} onOpenChange={handleOpenChange} {...props}>
          {children}
        </DialogContent>
      </DialogContext.Provider>
    );
  },
);
Dialog.displayName = "Dialog";

const DialogContext = React.createContext<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
}>({ open: false, onOpenChange: () => {} });

const DialogTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ children, ...props }, ref) => {
  const { onOpenChange } = React.useContext(DialogContext);
  return (
    <button
      ref={ref}
      onClick={(e) => {
        e.preventDefault();
        onOpenChange(true);
      }}
      {...props}
    >
      {children}
    </button>
  );
});
DialogTrigger.displayName = "DialogTrigger";

type DialogContentProps = React.HTMLAttributes<HTMLDivElement> & {
  onOpenChange?: (open: boolean) => void;
};

const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(
  ({ onOpenChange, children, className, onClick: propsOnClick, ...props }, ref) => {
    const ctx = React.useContext(DialogContext);
    // Usa o onOpenChange recebido por props ou o do contexto (Dialog pai).
    const handleClose = () => (onOpenChange ?? ctx.onOpenChange)(false);
    const previousFocus = React.useRef<HTMLElement | null>(null);
    const contentRef = React.useRef<HTMLDivElement | null>(null);

    React.useEffect(() => {
      // Ao abrir: guarda o elemento com foco e foca o primeiro elemento focável do modal.
      previousFocus.current = document.activeElement as HTMLElement | null;
      const element = contentRef.current;
      if (element) {
        const focusable = element.querySelector<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        focusable?.focus();
      }

      return () => {
        // Ao fechar: devolve o foco ao elemento que estava ativo antes de abrir.
        previousFocus.current?.focus();
      };
    }, []);

    return (
      <div
        ref={(node) => {
          contentRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        role="dialog"
        aria-modal="true"
        className={cn(
          DIALOG_DEFAULT,
          "flex flex-col gap-6 text-left sm:max-w-[420px] max-h-[88dvh] overflow-y-auto overscroll-contain p-6",
          className,
        )}
        onClick={(e) => {
          propsOnClick?.(e);
          e.stopPropagation();
          if (e.target === e.currentTarget) handleClose();
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") handleClose();
        }}
        {...props}
      >
        {children}
        <DialogClose />
      </div>
    );
  },
);
DialogContent.displayName = "DialogContent";

const DialogOverlay = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    return (
      <div ref={ref} className={cn(DIALOG_BACKDROP, "backdrop-blur-sm", className)} {...props} />
    );
  },
);
DialogOverlay.displayName = "DialogOverlay";

const DialogClose = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => {
  const ctx = React.useContext(DialogContext);
  return (
    <button
      ref={ref}
      onClick={() => ctx.onOpenChange(false)}
      className={cn(
        "absolute right-2 top-2 rounded-full p-1.5 text-foreground/60 opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none",
        className,
      )}
      {...props}
    >
      <X className="h-4 w-4" aria-hidden="true" />
      <span className="sr-only">Fechar</span>
    </button>
  );
});
DialogClose.displayName = "DialogClose";

type DialogHeaderProps = React.HTMLAttributes<HTMLDivElement>;

const DialogHeader = React.forwardRef<HTMLDivElement, DialogHeaderProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("flex flex-col space-y-2 text-center sm:text-left mb-8", className)}
        {...props}
      />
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
        className={cn(
          "flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 sm:space-x-3 mt-8",
          className,
        )}
        {...props}
      />
    );
  },
);
DialogFooter.displayName = "DialogFooter";

type DialogTitleProps = React.HTMLAttributes<HTMLHeadingElement>;

const DialogTitle = React.forwardRef<HTMLHeadingElement, DialogTitleProps>(
  ({ className, ...props }, ref) => {
    return (
      <h2
        ref={ref}
        className={cn("text-xl font-bold leading-none tracking-tight", className)}
        {...props}
      />
    );
  },
);
DialogTitle.displayName = "DialogTitle";

type DialogDescriptionProps = React.HTMLAttributes<HTMLParagraphElement>;

const DialogDescription = React.forwardRef<HTMLParagraphElement, DialogDescriptionProps>(
  ({ className, ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={cn("text-base text-foreground/90 leading-relaxed", className)}
        {...props}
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
