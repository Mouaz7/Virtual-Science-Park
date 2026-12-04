/**
 * The colour theme: light (white, sea blue) or dark (deep sea slate).
 *
 * The choice is a cookie, read by an inline script before the first paint
 * (THEME_SCRIPT), so the layout never reads request data for it and a page
 * never flashes in the wrong theme. Without the cookie the site is light.
 */
export const THEMES = ["light", "dark"] as const;
export type Theme = (typeof THEMES)[number];

export const THEME_COOKIE = "vsp-theme";
export const DEFAULT_THEME: Theme = "light";

/** One year, in seconds. */
const MAX_AGE = 60 * 60 * 24 * 365;

export function isTheme(value: unknown): value is Theme {
  return typeof value === "string" && (THEMES as readonly string[]).includes(value);
}

/** The theme a cookie header asks for, or the default. */
export function themeFromCookie(cookie: string): Theme {
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${THEME_COOKIE}=([^;]*)`));
  return match && isTheme(match[1]) ? match[1] : DEFAULT_THEME;
}

/** The Set-Cookie value that stores a theme for a year, site-wide. */
export function themeCookie(theme: Theme): string {
  return `${THEME_COOKIE}=${theme}; path=/; max-age=${MAX_AGE}; samesite=lax`;
}

/** Puts the theme's class on <html> (and nothing else) and tells the browser which scheme it is. */
export function applyTheme(root: HTMLElement, theme: Theme) {
  root.classList.remove(...THEMES);
  root.classList.add(theme);
  root.style.colorScheme = theme;
}

/** Runs while the page is parsed: the stored theme on <html> before anything is drawn. */
export const THEME_SCRIPT = `(function(){try{var m=document.cookie.match(/(?:^|;\\s*)${THEME_COOKIE}=([^;]*)/);var t=m&&m[1]==="dark"?"dark":"light";var r=document.documentElement;r.classList.remove("light","dark");r.classList.add(t);r.style.colorScheme=t}catch(e){}})()`;
