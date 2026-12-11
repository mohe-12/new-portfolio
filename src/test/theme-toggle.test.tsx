import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ThemeToggle } from "@/components/site/ThemeToggle";

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  document.documentElement.classList.remove("dark");
  vi.restoreAllMocks();
});

describe("Theme selection", () => {
  it("starts in light theme by default", () => {
    render(<ThemeToggle />);
    expect(document.documentElement).not.toHaveClass("dark");
    expect(screen.getByRole("button", { name: "Switch to dark theme" })).toBeInTheDocument();
  });

  it("switches between dark and light and remembers each choice", () => {
    render(<ThemeToggle />);
    fireEvent.click(screen.getByRole("button", { name: "Switch to dark theme" }));
    expect(window.localStorage.getItem("portfolio-theme")).toBe("dark");
    fireEvent.click(screen.getByRole("button", { name: "Switch to light theme" }));
    expect(window.localStorage.getItem("portfolio-theme")).toBe("light");
  });

  it("restores a saved dark selection", () => {
    window.localStorage.setItem("portfolio-theme", "dark");
    render(<ThemeToggle />);
    fireEvent.click(screen.getByRole("button", { name: "Switch to light theme" }));
    expect(window.localStorage.getItem("portfolio-theme")).toBe("light");
  });

  it("remains usable when saving a preference is blocked", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Blocked");
    });
    render(<ThemeToggle />);
    expect(() =>
      fireEvent.click(screen.getByRole("button", { name: "Switch to dark theme" })),
    ).not.toThrow();
    expect(() =>
      fireEvent.click(screen.getByRole("button", { name: "Switch to light theme" })),
    ).not.toThrow();
  });
});
