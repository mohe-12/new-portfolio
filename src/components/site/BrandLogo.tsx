// Brand logo: rounded "M" badge + "Mohe" lettering, drawn as strokes so it stays crisp everywhere.
// Colors come from theme tokens (primary / accent); the header overrides primary to white.
type BrandLogoProps = { className?: string };

export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 300 100"
      role="img"
      aria-label="Mohe — Mohammed Hasen"
      className={className}
    >
      <g className="fill-none stroke-primary" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="10" width="80" height="80" rx="24" strokeWidth={6} />
        <path d="M27 69V33l19 22 19-22v36" strokeWidth={8} />
        <g strokeWidth={8}>
          <path d="M108 72V28l20 26 20-26v44" />
          <circle cx="175" cy="57" r="15" />
          <path d="M202 26v46M202 57a14 14 0 0 1 28 0v15" />
          <path d="M245 57h30a15 15 0 1 0 -4.4 10.6" />
        </g>
      </g>
      <circle className="fill-accent" cx="78" cy="18" r="8" />
      <circle className="fill-accent" cx="291" cy="70" r="5" />
    </svg>
  );
}
