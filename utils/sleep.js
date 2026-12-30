import { colors } from "../theme/colors";

export const SLEEP_MIN = 0;
export const SLEEP_MAX = 10;
export const SLEEP_GOAL = 8; // hours a night; the card shows how far you are from it

// Color for a night's sleep (whole hours): 0-4 red, 5-6 yellow, 7-8 green,
// above 8 blue. Null when nothing has been logged.
export function sleepColor(hours) {
  if (hours == null) return null;
  if (hours <= 4) return colors.red;
  if (hours <= 6) return colors.warning;
  if (hours <= 8) return colors.ok;
  return colors.blue;
}

// For the legend in the sleep popup.
export const SLEEP_BANDS = [
  { label: "0–4", color: colors.red },
  { label: "5–6", color: colors.warning },
  { label: "7–8", color: colors.ok },
  { label: "9–10", color: colors.blue },
];
