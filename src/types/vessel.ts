/* A vessel on Poseidon's map: the line it sails on, and what is checked about it. Made up. */
export type Vessel = {
  number: number;
  way: string;
  /* How far along it is at first, 0 to 1, and how fast it moves on the drawing */
  start: number;
  pace: number;
  speed: string;
  time: string;
  isLegal: boolean;
};
