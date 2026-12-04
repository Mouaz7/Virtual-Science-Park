"use client";

import { THEME_SCRIPT } from "@/lib/theme";

/**
 * Puts the stored colour theme on <html> while the browser parses the page,
 * before the first paint, so a page never flashes in the wrong theme. Inert
 * when React renders it in the browser (the same pattern as HtmlLangScript).
 */
export function ThemeScript() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }}
    />
  );
}
