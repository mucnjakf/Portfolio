export type Workout = {
  exercise: string;
  category: "Strength" | "Cardio" | "Mobility";
  sets: number;
  reps: number;
  minutes: number;
};
