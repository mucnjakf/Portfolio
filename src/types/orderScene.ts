/* What the four layers show at one moment of the order's way */
export type OrderScene = {
  seconds: number;
  /* The layer the order is in, -1 for none */
  layer: number;
  /* The parts of the drawings that are lit */
  lit: string[];
  reports: string[];
  /* The step the backend works on */
  step: number;
  /* How far the order is in the domain and on the screens, -1 before it is sent */
  settled: number;
  shown: number;
};
