// Personal logo: a violet hexagon with a stylised "Z" and a coral accent dot.
// Rendered as inline SVG so it stays sharp at any size.
export default function Logo({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Zaloa Fernández Soto logo"
      className="logo-mark"
    >
      <rect width="64" height="64" rx="16" fill="#0F1B3D" />
      <path d="M32 7 54 19.5v25L32 57 10 44.5v-25z" fill="#5B4BDB" />
      <path
        d="M22 22h20l-14 20h15"
        fill="none"
        stroke="#fff"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="46" cy="18" r="3.2" fill="#FF6B5A" />
    </svg>
  );
}
