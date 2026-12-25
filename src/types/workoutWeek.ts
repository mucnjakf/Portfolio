import type { Workout } from "./workout.ts";

/* What the drawing of GymLog shows: every day of a week, and what comes to today. Made up. */
export type WorkoutWeek = {
  week: Workout[][];
  today: number;
  new: Workout[];
};
