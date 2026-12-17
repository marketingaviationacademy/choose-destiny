import { useState } from 'react';
import type { GatewayLinkItem } from '../data/gatewayLinks';

interface AviationInstrumentStageProps {
  activeLink: GatewayLinkItem | null;
}

const COMPASS_TICKS = Array.from({ length: 36 }, (_, i) => i * 10);

export function AviationInstrumentStage({ activeLink }: AviationInstrumentStageProps) {
  const [aircraftFailed, setAircraftFailed] = useState(false);
  const [instrumentsFailed, setInstrumentsFailed] = useState(false);

  const headingDeg = activeLink ? activeLink.bearing : 360;
  const formattedHeading = String(headingDeg).padStart(3, '0');

  return (
    <div
      aria-hidden="true"
      className="relative flex w-full flex-col items-center justify-center select-none"
    >
      {/* Main Interactive Compass / Radar Ring + Aircraft Technical Sketch */}
      <div className="relative flex aspect-square w-full max-w-[340px] items-center justify-center sm:max-w-[400px] lg:max-w-[460px]">
        {/* Circular Radar & Azimuth Compass SVG */}
        <svg viewBox="0 0 440 440" fill="none" className="absolute inset-0 h-full w-full">
          {/* Outer compass ring */}
          <circle cx="220" cy="220" r="204" stroke="#E8EBF0" strokeWidth="0.9" />
          <circle
            cx="220"
            cy="220"
            r="164"
            stroke="#ECEFF4"
            strokeWidth="0.8"
            strokeDasharray="3 6"
          />
          <circle cx="220" cy="220" r="118" stroke="#F0F2F6" strokeWidth="0.75" />

          {/* Crosshair horizon axes */}
          <line x1="220" y1="22" x2="220" y2="54" stroke="#E4E7EC" strokeWidth="0.8" />
          <line x1="220" y1="386" x2="220" y2="418" stroke="#E4E7EC" strokeWidth="0.8" />
          <line x1="22" y1="220" x2="54" y2="220" stroke="#E4E7EC" strokeWidth="0.8" />
          <line x1="386" y1="220" x2="418" y2="220" stroke="#E4E7EC" strokeWidth="0.8" />

          {/* 36 precision azimuth ticks */}
          {COMPASS_TICKS.map((deg) => {
            const isMajor = deg % 90 === 0;
            const isMid = deg % 30 === 0;
            const rOuter = 204;
            const rInner = isMajor ? 191 : isMid ? 196 : 199;
            return (
              <line
                key={deg}
                x1="220"
                y1={220 - rOuter}
                x2="220"
                y2={220 - rInner}
                stroke={deg === 0 ? '#E1251B' : isMajor ? '#B8C0CC' : '#DCE0E7'}
                strokeWidth={deg === 0 ? 1.5 : isMajor ? 1.1 : 0.75}
                transform={`rotate(${deg} 220 220)`}
              />
            );
          })}

          {/* Gentle rotating radar sweep line */}
          <g className="animate-radar-sweep">
            <line
              x1="220"
              y1="220"
              x2="220"
              y2="56"
              stroke="#CFD5DF"
              strokeWidth="0.9"
              opacity="0.7"
            />
            <path
              d="M220 220 L220 56 A164 164 0 0 1 286 70 Z"
              fill="#E6E9EE"
              fillOpacity="0.16"
            />
          </g>

          {/* Responsive Heading Bug Indicator (tracks hovered/selected gateway control) */}
          <g
            className={`origin-[220px_220px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              headingDeg === 42
                ? 'rotate-[42deg]'
                : headingDeg === 128
                  ? 'rotate-[128deg]'
                  : headingDeg === 224
                    ? 'rotate-[224deg]'
                    : headingDeg === 312
                      ? 'rotate-[312deg]'
                      : 'rotate-0'
            }`}
          >
            <polygon
              points="220,16 215.5,24 224.5,24"
              fill={activeLink ? '#E1251B' : '#9AA3AF'}
              opacity={activeLink ? 0.92 : 0.55}
            />
            <line
              x1="220"
              y1="26"
              x2="220"
              y2="46"
              stroke={activeLink ? '#E1251B' : '#B5BDC9'}
              strokeWidth="1.2"
              opacity={activeLink ? 0.75 : 0.45}
            />
          </g>

          {/* Cardinal markers */}
          <text
            x="220"
            y="12"
            textAnchor="middle"
            className="fill-[#9AA2AE] text-[9px] tracking-[0.12em]"
          >
            N
          </text>
          <text
            x="430"
            y="223"
            textAnchor="middle"
            className="fill-[#B0B7C2] text-[9px] tracking-[0.12em]"
          >
            E
          </text>
          <text
            x="220"
            y="434"
            textAnchor="middle"
            className="fill-[#B0B7C2] text-[9px] tracking-[0.12em]"
          >
            S
          </text>
          <text
            x="10"
            y="223"
            textAnchor="middle"
            className="fill-[#B0B7C2] text-[9px] tracking-[0.12em]"
          >
            W
          </text>
        </svg>

        {/* High-Craft Single-Engine Training Aircraft Pencil Technical Sketch */}
        {!aircraftFailed && (
          <div className="animate-aviation-float relative z-10 w-[82%] sm:w-[85%]">
            <img
              src="/src/assets/images/sketch_training_aircraft_1797484752979.jpg"
              alt=""
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              onError={() => setAircraftFailed(true)}
              className="h-auto w-full object-contain opacity-[0.46] mix-blend-multiply"
            />
          </div>
        )}

        {/* Quiet Altitude Scale Ticks along right rim (desktop only) */}
        <div className="pointer-events-none absolute top-1/2 -right-4 hidden -translate-y-1/2 flex-col items-end gap-5 text-[9.5px] tracking-[0.08em] text-[#B5BDC8] tabular-nums xl:flex">
          <div className="flex items-center gap-1.5">
            <span>FL40</span>
            <span className="h-px w-2.5 bg-[#DCE0E7]" />
          </div>
          <div className="flex items-center gap-1.5">
            <span>FL30</span>
            <span className="h-px w-2 bg-[#E6E9EE]" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className={activeLink ? 'text-[#E1251B]' : 'text-[#8E96A3]'}>FL20</span>
            <span
              className={`h-px w-3.5 transition-colors duration-200 ${
                activeLink ? 'bg-[#E1251B]/70' : 'bg-[#C8CFD9]'
              }`}
            />
          </div>
          <div className="flex items-center gap-1.5">
            <span>FL10</span>
            <span className="h-px w-2 bg-[#E6E9EE]" />
          </div>
        </div>
      </div>

      {/* Interactive Minimal Waypoint / Heading Readout below the aircraft sketch */}
      <div className="mt-4 flex items-center justify-center gap-3 text-[11px] font-normal tracking-[0.1em] text-[#7F8794] uppercase">
        <span className="tabular-nums">
          HDG{' '}
          <span
            className={`transition-colors duration-200 ${
              activeLink ? 'text-[#E1251B]' : 'text-[#465159]'
            }`}
          >
            {formattedHeading}°
          </span>
        </span>
        <span className="text-[#D5DAE2]">/</span>
        <span className="transition-colors duration-200">
          {activeLink ? `VECTOR: ${activeLink.waypointLabel}` : 'VECTOR: STANDBY'}
        </span>
      </div>

      {/* Subtle Cockpit Instruments Technical Line Drawing tucked quietly below on desktop */}
      {!instrumentsFailed && (
        <div className="mt-5 hidden w-[230px] justify-center lg:flex">
          <img
            src="/src/assets/images/sketch_cockpit_instruments_1797484753948.jpg"
            alt=""
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            onError={() => setInstrumentsFailed(true)}
            className="h-auto w-full object-contain opacity-[0.26] mix-blend-multiply"
          />
        </div>
      )}
    </div>
  );
}
