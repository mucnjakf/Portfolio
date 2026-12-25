import type { BillLine } from "./billLine.ts";

export type Bill = {
  number: number;
  customer: string;
  city: string;
  lines: BillLine[];
};
