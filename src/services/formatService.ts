const Euro = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const Clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Zagreb",
  hour: "2-digit",
  minute: "2-digit",
});

export const FormatService = {
  euro: (value: number) => {
    return `€${Euro.format(value)}`;
  },

  // The time in Zagreb right now
  clock: () => {
    return Clock.format(new Date());
  },

  sentences: (text: string) => {
    return text.split(/(?<=\.) /);
  },
};
