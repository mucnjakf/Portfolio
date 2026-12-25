import type { Strand } from "../types/strand.ts";

const Turn = 2 * Math.PI;

// Looks random, but gives the same number every time
function pick(line: number, slot: number) {
  const value = Math.sin((line + 1) * 91.7 + slot * 47.3) * 43758.5;

  return value - Math.floor(value);
}

export const StrandService = {
  make: (count: number, seed = 0): Strand[] => {
    return Array.from({ length: count }, (_, index) => {
      const line = index + seed;

      return {
        start: (index + 0.5) / count,
        phase: [1, 2, 3].map((slot) => pick(line, slot) * Turn),
        wave: [1.2 + pick(line, 4) * 1.5, 2 + pick(line, 5) * 1.8],
        sway: 0.5 + pick(line, 6) * 0.7,
        speed: 0.045 + pick(line, 7) * 0.045,
        offset: pick(line, 8),
      };
    });
  },

  // How far a line strays at a place on it, 0 to 1: along its course, and across it
  stray: ({ phase, wave, sway }: Strand, at: number, seconds: number) => {
    // Nothing at both ends of a line, most in the middle
    const slack = Math.sin(Math.PI * Math.min(1, at * 1.05)) ** 1.1;

    return [
      slack * sway * Math.sin(wave[1] * Turn * at + phase[1] + seconds * 0.24),
      slack *
        (Math.sin(wave[0] * Turn * at + phase[0] + seconds * 0.34) * 0.62 +
          Math.sin(wave[1] * 4.6 * at + phase[2] - seconds * 0.22) * 0.5),
    ];
  },
};
