import { useCallback, useEffect, useRef, useState } from 'react';
import { cockpitAudio } from './audio/cockpitAudio';
import { AcademyLogo } from './components/AcademyLogo';
import { AviationBackground } from './components/AviationBackground';
import { AviationInstrumentStage } from './components/AviationInstrumentStage';
import { GatewayButton } from './components/GatewayButton';
import { OpeningIntro } from './components/OpeningIntro';
import { RunwayGraphic } from './components/RunwayGraphic';
import { SoundControls } from './components/SoundControls';
import { GATEWAY_LINKS, type GatewayLinkItem } from './data/gatewayLinks';

const SESSION_SOUND_KEY = 'airways_cockpit_sound_v1';
const SESSION_AMBIENCE_KEY = 'airways_cockpit_ambience_v1';

const BUTTON_DELAY_CLASSES = [
  '[animation-delay:190ms]',
  '[animation-delay:260ms]',
  '[animation-delay:330ms]',
  '[animation-delay:400ms]',
] as const;

function readSessionBool(key: string): boolean {
  try {
    return window.sessionStorage.getItem(key) === 'true';
  } catch {
    return false;
  }
}

function writeSessionBool(key: string, value: boolean): void {
  try {
    window.sessionStorage.setItem(key, value ? 'true' : 'false');
  } catch {
    // Ignore storage restriction in private frames
  }
}

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  // Strictly OFF by default on a fresh session; remembered within the visitor's session
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => readSessionBool(SESSION_SOUND_KEY));
  const [ambienceEnabled, setAmbienceEnabled] = useState<boolean>(() =>
    readSessionBool(SESSION_AMBIENCE_KEY)
  );
  const [hoveredLink, setHoveredLink] = useState<GatewayLinkItem | null>(null);
  const [activatedId, setActivatedId] = useState<GatewayLinkItem['id'] | null>(null);
  const activationTimerRef = useRef<number | null>(null);

  // If visitor had already enabled sound earlier in the same session, keep engine
  // primed without autoplaying before a user gesture.
  useEffect(() => {
    if (!soundEnabled) return;
    const unlockOnGesture = () => {
      cockpitAudio.setEnabled(true, false);
      if (ambienceEnabled) {
        cockpitAudio.setAmbience(true);
      }
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
    };
    window.addEventListener('pointerdown', unlockOnGesture, { once: true });
    window.addEventListener('keydown', unlockOnGesture, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
    };
  }, [soundEnabled, ambienceEnabled]);

  useEffect(() => {
    return () => {
      if (activationTimerRef.current !== null) {
        window.clearTimeout(activationTimerRef.current);
      }
    };
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      writeSessionBool(SESSION_SOUND_KEY, next);
      cockpitAudio.setEnabled(next, true);
      if (!next) {
        cockpitAudio.setAmbience(false);
      } else if (ambienceEnabled) {
        cockpitAudio.setAmbience(true);
      }
      return next;
    });
  }, [ambienceEnabled]);

  const handleToggleSoundDuringIntro = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      writeSessionBool(SESSION_SOUND_KEY, next);
      cockpitAudio.setEnabled(next, false);
      if (next) {
        cockpitAudio.playEngineStartup();
        if (ambienceEnabled) {
          cockpitAudio.setAmbience(true);
        }
      } else {
        cockpitAudio.setAmbience(false);
      }
      return next;
    });
  }, [ambienceEnabled]);

  const handleToggleAmbience = useCallback(() => {
    setAmbienceEnabled((prev) => {
      const next = !prev;
      writeSessionBool(SESSION_AMBIENCE_KEY, next);

      if (next && !soundEnabled) {
        setSoundEnabled(true);
        writeSessionBool(SESSION_SOUND_KEY, true);
        cockpitAudio.setEnabled(true, true);
      } else if (soundEnabled) {
        cockpitAudio.playSwitchTick(true);
      }

      cockpitAudio.setAmbience(next);
      return next;
    });
  }, [soundEnabled]);

  const handleMuteAll = useCallback(() => {
    setSoundEnabled(false);
    setAmbienceEnabled(false);
    writeSessionBool(SESSION_SOUND_KEY, false);
    writeSessionBool(SESSION_AMBIENCE_KEY, false);
    cockpitAudio.muteAll();
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleHoverStart = useCallback((item: GatewayLinkItem) => {
    setHoveredLink(item);
    cockpitAudio.playSwitchTick();
  }, []);

  const handleHoverEnd = useCallback(() => {
    setHoveredLink(null);
  }, []);

  const handleSelectLink = useCallback((item: GatewayLinkItem) => {
    cockpitAudio.playDestinationConfirm();
    setActivatedId(item.id);
    setHoveredLink(item);

    if (activationTimerRef.current !== null) {
      window.clearTimeout(activationTimerRef.current);
    }
    activationTimerRef.current = window.setTimeout(() => {
      setActivatedId(null);
    }, 650);
  }, []);

  const activeStageLink =
    GATEWAY_LINKS.find((link) => link.id === activatedId) ?? hoveredLink;

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-white text-[#22262C]">
      {/* Short, elegant opening experience with Skip Intro */}
      {showIntro && (
        <OpeningIntro
          soundEnabled={soundEnabled}
          onToggleSoundDuringIntro={handleToggleSoundDuringIntro}
          onComplete={handleIntroComplete}
        />
      )}

      {/* Subtle animated flight-path & aircraft silhouette background layer */}
      <AviationBackground />

      {/* Top Header: Official Logo + Cockpit Sound Controls */}
      <header className="relative z-20 mx-auto flex w-full max-w-[1200px] flex-col items-center justify-between gap-4 px-5 pt-6 pb-2 sm:flex-row sm:px-8 sm:pt-8 lg:px-12">
        <div className="animate-gateway-fade flex items-center justify-center sm:justify-start">
          <AcademyLogo size="header" />
        </div>

        <div className="animate-gateway-fade [animation-delay:80ms]">
          <SoundControls
            soundEnabled={soundEnabled}
            ambienceEnabled={ambienceEnabled}
            onToggleSound={handleToggleSound}
            onToggleAmbience={handleToggleAmbience}
            onMuteAll={handleMuteAll}
          />
        </div>
      </header>

      {/* Main Digital Gateway Workspace */}
      <main
        key={showIntro ? 'preload' : 'live'}
        className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center px-5 pt-8 pb-8 sm:px-8 sm:pt-10 lg:px-12 lg:pt-8"
      >
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Primary Focus Column: Status, Heading & Four Interactive Navigation Controls */}
          <section className="mx-auto flex w-full max-w-[540px] flex-col lg:col-span-6 lg:mx-0 lg:max-w-[530px]">
            {/* Minimal Aviation Status Element (clean unboxed cockpit metadata) */}
            <div className="animate-gateway-up flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] font-normal tracking-[0.11em] text-[#7A828F] uppercase [animation-delay:40ms] lg:justify-start">
              <span>
                FLIGHT STATUS: <span className="text-[#E1251B]">READY</span>
              </span>
              <span aria-hidden="true" className="text-[#D2D7E0]">
                ·
              </span>
              <span>DESTINATION: YOUR NEXT JOURNEY</span>
            </div>

            {/* Subtle horizon accent rule */}
            <div
              aria-hidden="true"
              className="animate-gateway-fade mx-auto mt-5 mb-5 h-[1.5px] w-9 bg-[#E1251B]/80 [animation-delay:80ms] lg:mx-0"
            />

            {/* Main Heading */}
            <h1 className="animate-gateway-up text-center text-[22px] leading-[1.32] font-normal tracking-[0.06em] text-balance text-[#1F2329] [animation-delay:110ms] sm:text-[26px] lg:text-left">
              YOUR AVIATION JOURNEY STARTS HERE.
            </h1>

            {/* Supporting Text */}
            <p className="animate-gateway-up mt-3.5 text-center text-[14.5px] leading-[1.68] font-normal text-[#636B77] [animation-delay:150ms] sm:text-[15px] lg:text-left">
              Explore our world of aviation. Connect with us and take your next step towards the
              skies.
            </p>

            {/* Four Primary Cockpit Navigation Controls */}
            <nav
              aria-label="Airways Aviation Academy official destinations"
              className="mt-8 flex w-full flex-col gap-3.5 sm:mt-9"
            >
              {GATEWAY_LINKS.map((item, idx) => (
                <GatewayButton
                  key={item.id}
                  item={item}
                  delayClass={BUTTON_DELAY_CLASSES[idx] ?? '[animation-delay:400ms]'}
                  isActivated={activatedId === item.id}
                  onHoverStart={handleHoverStart}
                  onHoverEnd={handleHoverEnd}
                  onSelect={handleSelectLink}
                />
              ))}
            </nav>
          </section>

          {/* Desktop Right-Side (Mobile Below-Buttons) Technical Aircraft & Compass Stage */}
          <aside className="animate-gateway-fade mx-auto flex w-full max-w-[460px] flex-col items-center justify-center [animation-delay:240ms] lg:col-span-6 lg:max-w-none">
            <AviationInstrumentStage activeLink={activeStageLink} />
          </aside>
        </div>

        {/* Subtle Animated Runway Graphic near the footer */}
        <div className="mt-12 w-full sm:mt-14 lg:mt-16">
          <RunwayGraphic />
        </div>
      </main>

      {/* Minimal Centered Footer */}
      <footer className="animate-gateway-up relative z-10 mx-auto w-full max-w-[1200px] px-5 pt-2 pb-10 text-center [animation-delay:540ms] sm:pb-12">
        <p className="text-[11.5px] leading-[1.6] font-normal tracking-[0.1em] text-[#5F6773] uppercase">
          STAY CONNECTED. STAY INSPIRED. STAY AVIATION.
        </p>
        <p className="mt-1.5 text-[12px] font-normal tracking-[0.04em] text-[#929AA6]">
          Airways Aviation Academy | Hyderabad
        </p>
      </footer>
    </div>
  );
}
