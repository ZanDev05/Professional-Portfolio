function Logo({ className = "size-10", ...props }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="miter"
      strokeLinecap="butt"
      role="img"
      aria-label="Zandro Delgado"
      className={className}
      {...props}
    >
      <polygon points="2,14 14,2 62,2 62,62 2,62" strokeWidth="2.5" />
      <polyline points="11,18 29,18 11,46 29,46" strokeWidth="4.5" />
      <path d="M37 18 H46 L53 25 V39 L46 46 H37 Z" strokeWidth="4.5" />
    </svg>
  );
}

export default Logo;
