const Months = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");

export const DateService = {
  // The first and the last month of "Oct 2025 - May 2026", counted from the year 0. "Present" is
  // the month it is now.
  getSpan: (range: string) => {
    const now = new Date();

    return range.split(" - ").map((date) => {
      const [month, year] = date.split(" ");

      return date === "Present"
        ? now.getFullYear() * 12 + now.getMonth()
        : Number(year) * 12 + Months.indexOf(month);
    });
  },

  // With a proper dash
  format: (range: string) => {
    return range.replace(" - ", " – ");
  },
};
