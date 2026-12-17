import { useState } from 'react';

export function AviationBackground() {
  const [navFailed, setNavFailed] = useState(false);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-white"
    >
      {/* Subtle full-width curved flight-path line across upper background */}
      <svg
        viewBox="0 0 1440 260"
        fill="none"
        preserveAspectRatio="none"
        className="absolute top-6 left-0 h-[180px] w-full opacity-[0.55] sm:top-10 sm:h-[220px]"
      >
        <path
          d="M-40 210 C 320 190, 740 120, 1480 42"
          stroke="#E4E8EE"
          strokeWidth="1"
          strokeDasharray="6 8"
          className="animate-flight-dash"
        />
        <circle cx="290" cy="176" r="2.2" fill="#D5DBE3" />
        <circle cx="885" cy="108" r="2.2" fill="#E1251B" fillOpacity="0.45" />
      </svg>

      {/* Small minimal aircraft silhouette flying slowly across the upper sky band */}
      <div className="animate-aircraft-transit absolute top-[54px] left-0 w-full sm:top-[68px]">
        <svg viewBox="0 0 28 28" fill="none" className="h-4 w-4 text-[#9AA2AE]">
          <g transform="rotate(-7 14 14)">
            <path
              d="M24 14L15.4 12.4L10.3 4.5H8.8L11.2 12.4L5.6 12.6L3.8 10H2.5L3.5 14L2.5 18H3.8L5.6 15.4L11.2 15.6L8.8 23.5H10.3L15.4 15.6L24 14Z"
              fill="currentColor"
            />
          </g>
        </svg>
      </div>

      {/* Whisper-subtle navigation chart sketch anchored far bottom-left on wide screens */}
      {!navFailed && (
        <div className="animate-aviation-float-reverse absolute bottom-4 left-2 hidden w-[230px] xl:block">
          <img
            src="/src/assets/images/sketch_flight_navigation_1797484754985.jpg"
            alt=""
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            onError={() => setNavFailed(true)}
            className="h-auto w-full select-none object-contain opacity-[0.2] mix-blend-multiply"
          />
        </div>
      )}
    </div>
  );
}
