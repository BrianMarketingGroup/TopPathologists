/** TopOrthodontists bracket-tooth mark — tooth outline with archwire + bracket.
 *  Single color via currentColor (tint with text-* classes). */
export default function ToothMark({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg viewBox="0 0 40 40" className={className} style={style} aria-hidden="true">
      <g
        stroke="currentColor"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 4 C11.5 4 7 9 7.6 15.5 C8 20 9.4 24.5 10.6 29.5 C11.4 32.8 14.4 33.2 15.4 30 C16.5 26.4 17 24 20 24 C23 24 23.5 26.4 24.6 30 C25.6 33.2 28.6 32.8 29.4 29.5 C30.6 24.5 32 20 32.4 15.5 C33 9 28.5 4 20 4 Z" />
        <path d="M3 14.5 Q20 10.5 37 14.5" />
        <rect x="16.5" y="9.5" width="7" height="7" rx="1.2" />
      </g>
    </svg>
  );
}
