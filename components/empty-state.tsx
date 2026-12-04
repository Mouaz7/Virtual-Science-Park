import { cn } from "cn";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/**
 * A calm "nothing here yet" panel: an icon in a soft circle, a heading, one
 * line on why it is empty, and the next steps. The heading level is the
 * caller's, so the page keeps one h1 and a sensible outline. Decorative icon.
 */
export function EmptyState({
  icon: Icon,
  title,
  children,
  actions,
  headingLevel = "h2",
  size = "default",
  className,
}: {
  icon: LucideIcon;
  title?: string;
  children: ReactNode;
  actions?: ReactNode;
  headingLevel?: "h2" | "h3";
  size?: "default" | "sm";
  className?: string;
}) {
  const Heading = headingLevel;
  const small = size === "sm";
  return (
    <div
      className={cn(
        "flex animate-rise flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-card/50 text-center",
        small ? "px-5 py-8" : "px-6 py-12",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "grid place-items-center rounded-full bg-primary/10 text-primary ring-1 ring-primary/15",
          small ? "size-10" : "size-12",
        )}
      >
        <Icon className={small ? "size-5" : "size-6"} />
      </span>
      {title ? <Heading className={cn("font-semibold", small ? "text-base" : "text-lg")}>{title}</Heading> : null}
      <div className={cn("max-w-prose text-muted-foreground", small && "text-sm")}>{children}</div>
      {actions ? <div className="mt-1 flex flex-wrap justify-center gap-2">{actions}</div> : null}
    </div>
  );
}
