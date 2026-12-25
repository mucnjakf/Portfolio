/* The contract that is being read, the newest is 0, and how much of it is, 0 to 1. Above the list
   it is -1. */
export type ReadingPlace = {
  index: number;
  share: number;
};
