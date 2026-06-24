type LogoProps = {
  variant?: "dark" | "light";
  className?: string;
};

/**
 * Humacred wordmark — "huma" in navy (or white), "cred" in brand green.
 * Reproduced as SVG text from the brand reference.
 */
export function Logo({ variant = "dark", className }: LogoProps) {
  const humaColor = variant === "dark" ? "var(--navy)" : "#ffffff";
  return (
    <svg
      viewBox="0 0 320 70"
      role="img"
      aria-label="humacred"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        x="0"
        y="52"
        fontFamily='Manrope, "Inter", system-ui, sans-serif'
        fontWeight={800}
        fontSize="56"
        letterSpacing="-2.4"
      >
        <tspan fill={humaColor}>huma</tspan>
        <tspan fill="var(--brand-green)">cred</tspan>
      </text>
    </svg>
  );
}
