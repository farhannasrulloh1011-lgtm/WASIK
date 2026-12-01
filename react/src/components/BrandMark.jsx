/**
 * Wordmark ASIK. Satu sprite <symbol> dirender sekali di <App>,
 * lalu dipakai ulang lewat <use href="#asik-mark"> (header, footer, laci mobile).
 */
export function BrandSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="asikG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8ed0ff" />
          <stop offset=".5" stopColor="#3b7de0" />
          <stop offset="1" stopColor="#0046bd" />
        </linearGradient>
      </defs>
      <symbol id="asik-mark" viewBox="0 0 64 64">
        <rect width="64" height="64" rx="17" fill="url(#asikG)" />
        <path
          d="M32 16 19.5 45.5h5.4l2.5-6.1h9.2l2.5 6.1h5.4L32 16Zm-3.3 18.6 3.3-8 3.3 8h-6.6Z"
          fill="#fff"
        />
        <path
          d="M15 38.5c5.6 4.6 13.2 6.6 21 5.4"
          stroke="rgba(255,255,255,.6)"
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
        />
      </symbol>
    </svg>
  );
}

export default function BrandMark({ as = "span", className = "brand-mark" }) {
  const Tag = as;
  return (
    <Tag className={className} aria-hidden="true">
      <svg viewBox="0 0 64 64">
        <use href="#asik-mark" />
      </svg>
    </Tag>
  );
}
