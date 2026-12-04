"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { applyTheme, themeCookie } from "@/lib/theme";

/** <html>'s theme class is the one source of truth: watch it for changes. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}
const isDark = () => document.documentElement.classList.contains("dark");
/** Unknown on the server: the stored theme is only read in the browser. */
const unknown = () => null;

/**
 * Light or dark, in the header. A toggle button: pressed means dark. The icon
 * follows the theme class through CSS, so it is right before React runs; the
 * pressed state is read from <html> once the page is interactive.
 */
export function ThemeToggle({ label }: { label: string }) {
  const dark = useSyncExternalStore(subscribe, isDark, unknown);

  const toggle = () => {
    const root = document.documentElement;
    const next = isDark() ? "light" : "dark";
    // Fade the colours over for a moment (globals.css, .theme-fade), then let transitions be.
    root.classList.add("theme-fade");
    applyTheme(root, next);
    document.cookie = themeCookie(next);
    window.setTimeout(() => root.classList.remove("theme-fade"), 360);
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      onClick={toggle}
      aria-label={label}
      aria-pressed={dark ?? undefined}
      title={label}
      className="text-muted-foreground hover:text-foreground"
    >
      <Moon aria-hidden className="dark:hidden" />
      <Sun aria-hidden className="hidden dark:block" />
    </Button>
  );
}
