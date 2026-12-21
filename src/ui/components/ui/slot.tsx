import * as React from "react";

type SlotProps = React.HTMLAttributes<HTMLElement> & {
  children?: React.ReactNode;
};

export const Slot = React.forwardRef<HTMLElement, SlotProps>(({ children, ...props }, ref) => {
  if (!React.isValidElement(children)) {
    return null;
  }

  const childProps = children.props as Record<string, unknown>;
  const composedProps: Record<string, unknown> = { ...childProps, ...props };

  if (ref) {
    composedProps.ref = ref;
  }

  const originalRef = (children as unknown as { ref?: React.Ref<HTMLElement> }).ref;
  if (originalRef && typeof composedProps.ref !== "function") {
    composedProps.ref = (node: HTMLElement | null) => {
      if (typeof originalRef === "function") {
        originalRef(node);
      } else if (originalRef && typeof originalRef === "object") {
        (originalRef as React.RefObject<HTMLElement | null>).current = node;
      }
      if (typeof composedProps.ref === "function") {
        (composedProps.ref as (n: HTMLElement | null) => void)(node);
      }
    };
  }

  return React.cloneElement(children as React.ReactElement, composedProps);
});

Slot.displayName = "Slot";
