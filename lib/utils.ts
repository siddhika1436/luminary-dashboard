import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateActivityData() {
  const DAYS = 84;
  const today = new Date();
  const data = [];

  for (let i = DAYS - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dow = d.getDay(); // 0=Sun
    // Realistic pattern: weekdays heavier, some gaps
    const isWeekday = dow > 0 && dow < 6;
    const seed = (d.getDate() * 13 + d.getMonth() * 7) % 11;
    const base = isWeekday ? seed % 6 : seed % 3;
    data.push({
      date: d.toISOString().split("T")[0],
      count: base,
    });
  }
  return data;
}
