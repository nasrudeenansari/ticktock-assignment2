export function formatDateRange(startDate: string, endDate: string): string {
  const start = new Date(startDate);
  const end = new Date(endDate);

  const startDay = start.getDate();
  const endDay = end.getDate();

  const startMonthYear = start.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const endMonthYear = end.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  if (startMonthYear === endMonthYear) {
    return `${startDay} - ${endDay} ${startMonthYear}`;
  }

  const startFormatted = start.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
  });
  const endFormatted = end.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return `${startFormatted} - ${endFormatted}`;
}

export function formatDayLabel(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function groupEntriesByDate<T extends { date: string }>(
  entries: T[]
): Record<string, T[]> {
  return entries.reduce((acc, entry) => {
    if (!acc[entry.date]) acc[entry.date] = [];
    acc[entry.date].push(entry);
    return acc;
  }, {} as Record<string, T[]>);
}

export function getDateRangeOptions() {
  return [
    { value: "", label: "All Time" },
    { value: "this-week", label: "This Week" },
    { value: "last-week", label: "Last Week" },
    { value: "this-month", label: "This Month" },
    { value: "last-month", label: "Last Month" },
  ];
}
