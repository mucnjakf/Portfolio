import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useMotion } from "../../hooks/useMotion.ts";

// A silent recording that plays while it can be seen. Its picture stands for it until then, and
// where nothing moves.
function Recording({
  film,
  picture,
  alt,
}: {
  film: string;
  picture: string;
  alt: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const isSeen = useInView(video);
  const { still } = useMotion();
  const [isPlaying, setIsPlaying] = useState(false);
  const runs = isSeen && !still;

  useEffect(() => {
    const element = video.current!;

    if (runs) {
      element.play().then(
        () => setIsPlaying(true),
        // The browser may not allow it, to save power for example. The picture stays then.
        () => {},
      );
    } else {
      element.pause();
    }
  }, [runs]);

  return (
    <>
      <img
        src={picture}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 size-full object-cover"
      />
      <video
        ref={video}
        src={film}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        className={`absolute inset-0 size-full object-cover transition-opacity duration-200 ${isPlaying ? "" : "opacity-0"}`}
      />
    </>
  );
}

export default Recording;
