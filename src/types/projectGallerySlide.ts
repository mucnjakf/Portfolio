export type ProjectGallerySlide = {
  id: string;
  title: string;
  caption: string;
  /* How long it is shown while the slides take turns */
  seconds: number;
  /* What can be done with it, for the working models */
  hint?: string;
  /* The reels in it, whose screenshots are loaded ahead */
  reels?: string[];
};
