/* Where the parts of the hero's stack are, in pixels */
export type LayerLayout = {
  isWide: boolean;
  /* Too narrow for two rows of words beside the plates */
  isCompact: boolean;
  height: number;
  foot: number;
  side: number;
  /* The room the names keep when a layer is open */
  names: number;
  /* How large the stack and an opened plate are */
  fit: number;
  zoom: number;
  /* The centre of the stack, and of an opened plate */
  centre: number;
  openCentre: number;
  /* Where the line of each layer lies, and how far the next one is */
  lines: number[];
  drop: number;
};
