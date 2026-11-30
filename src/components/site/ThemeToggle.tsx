import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

type Theme = "light" | "dark";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem("portfolio-theme");
    } catch {
      /* Storage may be blocked. */
    }
    const preferred = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = (value: Theme) => {
      document.documentElement.classList.toggle("dark", value === "dark");
      setTheme(value);
    };
    apply(saved === "dark" || saved === "light" ? saved : preferred.matches ? "dark" : "light");
    const onPreference = (event: MediaQueryListEvent) => {
      if (saved !== "light" && saved !== "dark") apply(event.matches ? "dark" : "light");
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key !== "portfolio-theme") return;
      saved = event.newValue;
      apply(saved === "dark" || saved === "light" ? saved : preferred.matches ? "dark" : "light");
    };
    const onChoice = () => {
      saved = document.documentElement.classList.contains("dark") ? "dark" : "light";
    };
    preferred.addEventListener("change", onPreference);
    window.addEventListener("storage", onStorage);
    window.addEventListener("portfolio-theme-change", onChoice);
    return () => {
      preferred.removeEventListener("change", onPreference);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("portfolio-theme-change", onChoice);
    };
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    setTheme(next);
    try {
      window.localStorage.setItem("portfolio-theme", next);
    } catch {
      /* Still works without storage. */
    }
    window.dispatchEvent(new Event("portfolio-theme-change"));
  };

  return (
    <div className="theme-toggle group fixed z-[60]">
      <Button
        type="button"
        variant="outline"
        size="icon"
        aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        onClick={toggle}
        className="size-12 rounded-full border-border bg-card text-card-foreground shadow-soft transition-transform hover:scale-105 hover:bg-secondary hover:text-secondary-foreground active:scale-95 [&_svg]:size-5"
      >
        {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
      </Button>
    </div>
  );
}
