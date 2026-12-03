const FORMATTER = new Intl.DateTimeFormat("en-GB", {
  year: "numeric",
  month: "long",
  day: "numeric",
  // Content dates are date-only (UTC midnight). Without this, a build in a zone west of UTC prints the day before.
  timeZone: "UTC",
});

export function formatDate(date: Date): string {
  return FORMATTER.format(date);
}
