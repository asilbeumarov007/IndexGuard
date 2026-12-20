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
          fill={light ? "#DCF5E8" : "#103D32"}
        />
        <path
          d="M8 22L16 9L24 22H19.8L16 15.6L12.2 22H8Z"
          fill={light ? "#103D32" : "#DCF5E8"}
        />
        <rect
          x="13.5"
          y="20.5"
          width="5"
          height="3.2"
          rx="1"
          fill={light ? "#15805D" : "#FFFFFF"}
        />
      </svg>
      <span
        className={`font-display font-bold tracking-tight ${
          size === "sm" ? "text-base" : "text-lg"
        } ${light ? "text-white" : "text-[#103D32]"}`}
      >
        NEGIZ
      </span>
    </span>
  );
}
