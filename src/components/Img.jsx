// Image with intrinsic size (prevents layout shift), lazy loading by default.
// Pass `eager` for the main image above the fold.
export default function Img({ src, alt, className, eager = false, width = 1536, height = 1024 }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchpriority={eager ? "high" : undefined}
    />
  );
}
