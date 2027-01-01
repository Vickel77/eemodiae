export const DVC_MONTHS = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

/** Published years and their first month (1-12). Keep in step with YEARS in public/dvc/dvc-reader.js. */
const DVC_YEARS: Record<string, number> = { "2026": 7, "2027": 1 };

export const isDvcYear = (year: string) => year in DVC_YEARS;

export const isDvcMonth = (year: string, month: string) =>
  isDvcYear(year) && DVC_MONTHS.indexOf(month) + 1 >= DVC_YEARS[year];

/** Links shared before 2027 had no year (/dvc/august), so a bare month means 2026 where it exists. */
export const yearForBareMonth = (month: string) => (isDvcMonth("2026", month) ? "2026" : "2027");
