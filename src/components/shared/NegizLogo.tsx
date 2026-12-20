export function NegizLogo({
  light = false,
  size = "md",
}: {
  light?: boolean;
  size?: "sm" | "md";
}) {
  const iconSize = size === "sm" ? 26 : 30;
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="8"
          fill={light ? "#2D5BFF" : "#0F1A38"}
        />
        <path
          d="M16 6.5L24.5 10V15.5C24.5 20.6 20.9 24.7 16 26.2C11.1 24.7 7.5 20.6 7.5 15.5V10L16 6.5Z"
          fill={light ? "#FFFFFF" : "#2D5BFF"}
        />
        <path
          d="M12.5 16.2L15 18.7L20 13.5"
          stroke={light ? "#0F1A38" : "#FFFFFF"}
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`font-display font-bold tracking-tight ${
          size === "sm" ? "text-base" : "text-lg"
        } ${light ? "text-white" : "text-[#0F1A38]"}`}
      >
        IndexGuard
      </span>
    </span>
  );
}
