export function BrandMark({ size = 40, className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      height={size}
      viewBox="0 0 1024 1024"
      width={size}
    >
      <rect width="1024" height="1024" rx="230.4" fill="#0F3D3E" />
      <path
        d="M608.26 219.75 487.83 365.98v167.73"
        fill="none"
        stroke="#FBF8F3"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="43.01"
      />
      <path
        d="M487.83 400.38c120.43 0 120.43 124.73 0 124.73"
        fill="none"
        stroke="#FBF8F3"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="43.01"
      />
      <circle cx="608.26" cy="219.75" r="32.26" fill="#D88A2F" />
    </svg>
  );
}

export default function Logo({ theme = "dark", compact = false, size = 38 }) {
  return (
    <span className={`brand ${theme === "light" ? "brand--light" : ""}`}>
      <BrandMark size={size} />
      <span className="brand__text">
        <span className="brand__name">budgtr</span>
        {!compact && <span className="brand__by">by OpenLabs</span>}
      </span>
    </span>
  );
}
