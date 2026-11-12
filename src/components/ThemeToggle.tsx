"use client";

import { THEME_STORAGE_KEY, type Theme } from "./theme";

function applyTheme(next: Theme) {
    document.documentElement.dataset.theme = next;
    try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
        // Storage can be blocked (private mode); the theme still applies for this page view.
    }
}

/** Both icons are rendered; globals.css shows the sun in dark mode and the moon in light mode. */
export default function ThemeToggle({ label }: { label: string }) {
    const toggle = () => {
        const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
        applyTheme(current === "light" ? "dark" : "light");
    };

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={label}
            title={label}
            className="flex items-center justify-center w-10 h-10 rounded-[10px] border border-line-strong text-muted hover:text-ink hover:border-brand"
        >
            <svg className="theme-icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </svg>
            <svg className="theme-icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
            </svg>
        </button>
    );
}
