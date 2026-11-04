/**
 * The double-slash mark as inline SVG so it stays crisp at any size.
 * Geometry is traced from /public/brand/mark.png (512×512 canvas), cropped to the
 * shapes' bounding box. On the ink hero the first slash is white, the second purple.
 */
export function HeroSlashes({
  className = "",
  animate = true,
  first = "#FFFFFF",
  second = "var(--brand-accent)",
}: {
  className?: string;
  animate?: boolean;
  first?: string;
  second?: string;
}) {
  return (
    <svg
      viewBox="33 123 447 264"
      aria-hidden="true"
      focusable="false"
      className={className}
      preserveAspectRatio="xMinYMax meet"
    >
      <path
        d="M258 123 H386 L163 387 H33 Z"
        fill={first}
        className={animate ? "slash-in" : undefined}
      />
      <path
        d="M352 208 H480 L335 387 H207 Z"
        fill={second}
        className={animate ? "slash-in slash-in-delay" : undefined}
      />
    </svg>
  );
}
