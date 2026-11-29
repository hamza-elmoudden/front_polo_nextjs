/** localStorage key for the saved light/dark choice (components/ThemeToggle.tsx). */
export const THEME_STORAGE_KEY = "theme";

/**
 * Runs in <head> before the first paint (app/[lang]/layout.tsx): applies the saved choice, or
 * the OS setting when there is none, so the page never flashes the wrong theme.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
