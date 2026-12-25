export function readingTime(markdown: string) {
  const wordCount = markdown.trim().split(/\s+/).length;
  return `${Math.max(1, Math.round(wordCount / 200))} min read`;
}

export function dateRange(startDate: Date, endDate?: Date | string): string {
  const startMonth = startDate.toLocaleString("default", { month: "short" });
  const startYear = startDate.getFullYear().toString();
  let endMonth;
  let endYear;

  if (endDate) {
    if (typeof endDate === "string") {
      endMonth = "";
      endYear = endDate;
    } else {
      endMonth = `${endDate.toLocaleString("default", { month: "short" })} `;
      endYear = endDate.getFullYear().toString();
    }
  }

  return `${startMonth} ${startYear} - ${endMonth}${endYear}`;
}