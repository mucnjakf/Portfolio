// The logo of a company or a school. They are made for white.
function LogoImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <img
      src={src}
      alt={alt}
      width="48"
      height="48"
      loading="lazy"
      className={`size-12 bg-white object-contain outline outline-(length:--hair) outline-rule ${className}`}
    />
  );
}

export default LogoImage;
