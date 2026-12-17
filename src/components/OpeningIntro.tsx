import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { cockpitAudio } from '../audio/cockpitAudio';
import { AcademyLogo } from './AcademyLogo';

interface OpeningIntroProps {
  soundEnabled: boolean;
  onToggleSoundDuringIntro: () => void;
  onComplete: () => void;
}

export function OpeningIntro({
  soundEnabled,
  onToggleSoundDuringIntro,
  onComplete,
}: OpeningIntroProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const holdMs = prefersReduced ? 1100 : 2850;
    const fadeMs = prefersReduced ? 220 : 480;

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, holdMs);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, holdMs + fadeMs);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    if (exiting) return;
    cockpitAudio.playSwitchTick(true);
    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, 240);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Airways Aviation Academy Introduction"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-6 transition-opacity duration-450 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle top-right intro controls: Sound toggle & Skip Intro */}
      <div className="absolute top-5 right-5 flex items-center gap-3 sm:top-7 sm:right-8">
        <button
          type="button"
          onClick={onToggleSoundDuringIntro}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Mute cockpit sound' : 'Enable cockpit sound'}
          className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-[5px] border border-[#E6E9EE] bg-white px-3 py-1.5 text-[11.5px] font-normal tracking-[0.06em] whitespace-nowrap text-[#525A66] transition-colors duration-200 hover:border-[#CFD5DF] hover:text-[#1F2329] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E1251B]"
        >
          {soundEnabled ? (
            <Volume2 className="h-3.5 w-3.5 text-[#E1251B]" strokeWidth={1.65} aria-hidden="true" />
          ) : (
            <VolumeX className="h-3.5 w-3.5 text-[#8A929E]" strokeWidth={1.65} aria-hidden="true" />
          )}
          <span>{soundEnabled ? 'SOUND ON' : 'SOUND OFF'}</span>
        </button>

        <button
          type="button"
          onClick={handleSkip}
          className="min-h-[38px] cursor-pointer rounded-[5px] px-3 py-1.5 text-[11.5px] font-normal tracking-[0.08em] whitespace-nowrap text-[#6D7582] uppercase transition-colors duration-200 hover:text-[#1F2329] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E1251B]"
        >
          Skip Intro
        </button>
      </div>

      {/* Subtle circular radar/compass backdrop behind intro lockup */}
      <svg
        viewBox="0 0 360 360"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute h-[300px] w-[300px] text-[#E6E9EE] sm:h-[380px] sm:w-[380px]"
      >
        <circle cx="180" cy="180" r="168" stroke="currentColor" strokeWidth="0.8" />
        <circle
          cx="180"
          cy="180"
          r="128"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeDasharray="3 6"
        />
        <line x1="180" y1="6" x2="180" y2="20" stroke="#E1251B" strokeWidth="1.2" opacity="0.6" />
        <line x1="180" y1="340" x2="180" y2="354" stroke="currentColor" strokeWidth="0.9" />
        <line x1="6" y1="180" x2="20" y2="180" stroke="currentColor" strokeWidth="0.9" />
        <line x1="340" y1="180" x2="354" y2="180" stroke="currentColor" strokeWidth="0.9" />
      </svg>

      {/* Center Intro Choreography */}
      <div className="relative z-10 flex w-full max-w-[440px] flex-col items-center text-center">
        {/* Official Airways Aviation Academy Logo */}
        <div className="animate-gateway-fade">
          <AcademyLogo size="intro" />
        </div>

        {/* Gentle horizon flight path with small animated aircraft silhouette */}
        <div
          aria-hidden="true"
          className="relative mt-8 mb-6 flex h-10 w-full max-w-[300px] items-center justify-center overflow-hidden"
        >
          <svg viewBox="0 0 300 40" fill="none" className="h-full w-full">
            <path
              d="M12 28C96 26 188 22 288 12"
              stroke="#D8DDE5"
              strokeWidth="0.9"
              strokeDasharray="4 5"
              className="animate-flight-dash"
            />
            <circle cx="12" cy="28" r="2" fill="#E1251B" opacity="0.7" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="animate-intro-aircraft absolute left-0 h-4 w-4 text-[#465159]"
          >
            <path
              d="M21 12L13.5 10.6L9 3.5H7.6L9.7 10.6L4.8 10.8L3.2 8.4H2L2.9 12L2 15.6H3.2L4.8 13.2L9.7 13.4L7.6 20.5H9L13.5 13.4L21 12Z"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* Intro Heading */}
        <h1 className="animate-gateway-up text-[18px] leading-[1.35] font-normal tracking-[0.14em] text-[#1F2329] [animation-delay:280ms] sm:text-[21px]">
          YOUR JOURNEY. YOUR DESTINATION.
        </h1>

        {/* Supporting Text */}
        <p className="animate-gateway-up mt-3 text-[14px] leading-[1.6] font-normal text-[#666E7A] [animation-delay:460ms] sm:text-[15px]">
          Welcome to Airways Aviation Academy.
        </p>
      </div>
    </div>
  );
}
