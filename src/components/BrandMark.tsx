export function BrandMark({ size = 38 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="44" height="44" rx="11" fill="#0F172A" />
      {/* Bottom van der Waals chalcogenide sheet */}
      <path
        d="M22 35L9 28.5L22 22L35 28.5L22 35Z"
        fill="#0D9488"
        fillOpacity="0.38"
        stroke="#2DD4BF"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Middle transition-metal sheet */}
      <path
        d="M22 28.5L9 22L22 15.5L35 22L22 28.5Z"
        fill="#38BDF8"
        fillOpacity="0.32"
        stroke="#38BDF8"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Top golden chalcogen sheet */}
      <path
        d="M22 22L9 15.5L22 9L35 15.5L22 22Z"
        fill="#F59E0B"
        fillOpacity="0.28"
        stroke="#FBBF24"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Atomic lattice nodes */}
      <circle cx="22" cy="15.5" r="2.2" fill="#FBBF24" />
      <circle cx="15.5" cy="18.7" r="1.5" fill="#5EEAD4" />
      <circle cx="28.5" cy="18.7" r="1.5" fill="#5EEAD4" />
      <circle cx="22" cy="22" r="1.8" fill="#FFFFFF" />
    </svg>
  );
}
