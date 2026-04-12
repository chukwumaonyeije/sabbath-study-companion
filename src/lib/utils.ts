// ============================================================
// Sabbath Study Companion — Utility Functions
// ============================================================

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Tailwind class merging utility (required by shadcn/ui)
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format an ISO date string to a readable format
export function formatDate(isoString: string): string {
  const date = new Date(`${isoString}T12:00:00`);

  if (Number.isNaN(date.getTime())) {
    return isoString;
  }

  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Get today's date as an ISO date string (YYYY-MM-DD)
export function getTodayISO(): string {
  return new Date().toISOString().split("T")[0];
}

// Truncate text to a max length with ellipsis
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trimEnd() + "…";
}
