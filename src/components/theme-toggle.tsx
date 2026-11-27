"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { ComputerDesktopIcon, MoonIcon, SunIcon } from "@heroicons/react/24/outline";

const order = ["system", "light", "dark"] as const;
const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const { theme = "system", setTheme } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  const current = (order as readonly string[]).includes(theme) ? theme : "system";
  const next = order[(order.indexOf(current as (typeof order)[number]) + 1) % order.length];

  const label = !mounted
    ? "Theme"
    : current === "dark"
      ? "Dark"
      : current === "light"
        ? "Light"
        : "Auto";

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Switch theme (current: ${label})`}
      title={`Theme: ${label}`}
      className="header-action"
    >
      {mounted && current === "light" ? (
        <SunIcon />
      ) : mounted && current === "dark" ? (
        <MoonIcon />
      ) : (
        <ComputerDesktopIcon />
      )}
      <span>{label}</span>
    </button>
  );
}
