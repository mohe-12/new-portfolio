// Brand logo: solid gold "M" badge + white "Mohe" lettering, built from strokes so it stays crisp.
// High-contrast by design: it reads on navy, on the hero, and on the mobile menu overlay.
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
      {/* Badge: solid gold with a navy M */}
      <rect x="6" y="10" width="80" height="80" rx="24" fill="#F2B632" />
      <path
        d="M27 69V33l19 22 19-22v36"
        fill="none"
        stroke="#0A2D4B"
        strokeWidth={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Lettering: bold white */}
      <g fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round">
        <path d="M108 72V28l20 26 20-26v44" />
        <circle cx="175" cy="57" r="15" />
        <path d="M202 26v46M202 57a14 14 0 0 1 28 0v15" />
        <path d="M245 57h30a15 15 0 1 0 -4.4 10.6" />
      </g>

      {/* Accent dot after the "e" */}
      <circle cx="291" cy="70" r="5" fill="#F2B632" />
    </svg>
  );
}
