export function RunwayGraphic() {
  return (
    <div
      aria-hidden="true"
      className="animate-gateway-up flex w-full flex-col items-center justify-center [animation-delay:500ms]"
    >
      <svg
        viewBox="0 0 460 58"
        fill="none"
        className="h-auto w-full max-w-[360px] sm:max-w-[440px]"
      >
        {/* Subtle ascending flight path arc above the runway */}
        <path
          d="M192 35C248 35 298 28 354 12"
          stroke="#D3D8DF"
          strokeWidth="0.9"
          strokeDasharray="3 4"
          className="animate-flight-dash"
        />

        {/* Minimal single-engine aircraft silhouette on climbout */}
        <g transform="translate(366 8.5) rotate(72)" className="animate-flight-glide">
          <path
            d="M0 -7.2L1.1 -1.8L7.4 0.2V1.3L1.1 0.6L0.85 4.7L3 6V6.8L0 6.1L-3 6.8V6L-0.85 4.7L-1.1 0.6L-7.4 1.3V0.2L-1.1 -1.8L0 -7.2Z"
            fill="#9BA3AE"
          />
        </g>

        {/* Runway outer edge lines */}
        <line x1="20" y1="31" x2="440" y2="31" stroke="#E4E7EC" strokeWidth="0.9" />
        <line x1="20" y1="49" x2="440" y2="49" stroke="#E4E7EC" strokeWidth="0.9" />

        {/* Left runway threshold markings (piano keys) */}
        <g stroke="#CFD4DC" strokeWidth="1.2" strokeLinecap="round">
          <line x1="30" y1="34.5" x2="42" y2="34.5" />
          <line x1="30" y1="37.8" x2="42" y2="37.8" />
          <line x1="30" y1="42.2" x2="42" y2="42.2" />
          <line x1="30" y1="45.5" x2="42" y2="45.5" />
        </g>

        {/* Runway centerline dashes */}
        <line
          x1="58"
          y1="40"
          x2="402"
          y2="40"
          stroke="#C8CED6"
          strokeWidth="1.15"
          strokeDasharray="11 10"
        />

        {/* Sequential subtle precision runway approach light markers in Airways Aviation red */}
        <rect
          x="198"
          y="38.8"
          width="7"
          height="2.4"
          rx="1.2"
          fill="#E1251B"
          className="animate-runway-pulse-1"
        />
        <rect
          x="226"
          y="38.8"
          width="7"
          height="2.4"
          rx="1.2"
          fill="#E1251B"
          className="animate-runway-pulse-2"
        />
        <rect
          x="254"
          y="38.8"
          width="7"
          height="2.4"
          rx="1.2"
          fill="#E1251B"
          className="animate-runway-pulse-3"
        />

        {/* Right runway threshold markings (piano keys) */}
        <g stroke="#CFD4DC" strokeWidth="1.2" strokeLinecap="round">
          <line x1="418" y1="34.5" x2="430" y2="34.5" />
          <line x1="418" y1="37.8" x2="430" y2="37.8" />
          <line x1="418" y1="42.2" x2="430" y2="42.2" />
          <line x1="418" y1="45.5" x2="430" y2="45.5" />
        </g>
      </svg>
    </div>
  );
}
