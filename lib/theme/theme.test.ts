import { describe, expect, it } from "vitest";
import { DEFAULT_THEME, THEME_COOKIE, THEME_SCRIPT, isTheme, themeCookie, themeFromCookie } from ".";

describe("theme", () => {
  it("is light without a cookie", () => {
    expect(DEFAULT_THEME).toBe("light");
    expect(themeFromCookie("")).toBe("light");
    expect(themeFromCookie("other=1")).toBe("light");
  });

  it("reads a stored theme among other cookies", () => {
    expect(themeFromCookie(`${THEME_COOKIE}=dark`)).toBe("dark");
    expect(themeFromCookie(`a=1; ${THEME_COOKIE}=dark; b=2`)).toBe("dark");
    expect(themeFromCookie(`a=1; ${THEME_COOKIE}=light`)).toBe("light");
  });

  it("ignores a value that is not a theme, and a cookie that only ends with the name", () => {
    expect(themeFromCookie(`${THEME_COOKIE}=purple`)).toBe("light");
    expect(themeFromCookie(`not-${THEME_COOKIE}=dark`)).toBe("light");
    expect(isTheme("dark")).toBe(true);
    expect(isTheme("sepia")).toBe(false);
  });

  it("stores the theme for the whole site for a year", () => {
    expect(themeCookie("dark")).toBe(`${THEME_COOKIE}=dark; path=/; max-age=31536000; samesite=lax`);
  });

  it("puts the theme on <html> before the first paint, light unless the cookie says dark", () => {
    const run = (cookie: string) => {
      const classes = new Set(["light"]);
      const root = {
        classList: { remove: (...c: string[]) => c.forEach((x) => classes.delete(x)), add: (c: string) => classes.add(c) },
        style: { colorScheme: "" },
      };
      new Function("document", THEME_SCRIPT)({ cookie, documentElement: root });
      return { classes: [...classes], scheme: root.style.colorScheme };
    };
    expect(run(`${THEME_COOKIE}=dark`)).toEqual({ classes: ["dark"], scheme: "dark" });
    expect(run("")).toEqual({ classes: ["light"], scheme: "light" });
    expect(run(`${THEME_COOKIE}=nonsense`)).toEqual({ classes: ["light"], scheme: "light" });
  });
});
