import { Volume2, VolumeX, Wind } from 'lucide-react';

interface SoundControlsProps {
  soundEnabled: boolean;
  ambienceEnabled: boolean;
  onToggleSound: () => void;
  onToggleAmbience: () => void;
  onMuteAll: () => void;
}

export function SoundControls({
  soundEnabled,
  ambienceEnabled,
  onToggleSound,
  onToggleAmbience,
  onMuteAll,
}: SoundControlsProps) {
  return (
    <div
      role="group"
      aria-label="Cockpit audio controls"
      className="flex flex-wrap items-center justify-center gap-2 sm:justify-end"
    >
      {/* Primary Sound ON / OFF Toggle */}
      <button
        type="button"
        onClick={onToggleSound}
        aria-pressed={soundEnabled}
        aria-label={soundEnabled ? 'Turn cockpit sound effects off' : 'Turn cockpit sound effects on'}
        className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-[5px] border px-3 py-1.5 text-[11.5px] font-normal tracking-[0.06em] whitespace-nowrap transition-[background-color,border-color,color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E1251B] ${
          soundEnabled
            ? 'border-[#E1251B]/30 bg-[#FFFDFD] text-[#1F2329]'
            : 'border-[#E6E9EE] bg-white text-[#5E6673] hover:border-[#D0D6DF] hover:text-[#1F2329]'
        }`}
      >
        {soundEnabled ? (
          <Volume2 className="h-3.5 w-3.5 text-[#E1251B]" strokeWidth={1.65} aria-hidden="true" />
        ) : (
          <VolumeX className="h-3.5 w-3.5 text-[#8A929E]" strokeWidth={1.65} aria-hidden="true" />
        )}
        <span>{soundEnabled ? 'SOUND: ON' : 'SOUND: OFF'}</span>
      </button>

      {/* Optional Aircraft Cabin Ambience Toggle */}
      <button
        type="button"
        onClick={onToggleAmbience}
        aria-pressed={soundEnabled && ambienceEnabled}
        aria-label={
          soundEnabled && ambienceEnabled
            ? 'Turn aircraft cabin ambience off'
            : 'Turn aircraft cabin ambience on'
        }
        className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-[5px] border px-3 py-1.5 text-[11.5px] font-normal tracking-[0.06em] whitespace-nowrap transition-[background-color,border-color,color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E1251B] ${
          soundEnabled && ambienceEnabled
            ? 'border-[#465159]/35 bg-[#F8F9FB] text-[#1F2329]'
            : 'border-[#E6E9EE] bg-white text-[#6D7582] hover:border-[#D0D6DF] hover:text-[#1F2329]'
        }`}
      >
        <Wind
          className={`h-3.5 w-3.5 ${
            soundEnabled && ambienceEnabled ? 'text-[#E1251B]' : 'text-[#969EA9]'
          }`}
          strokeWidth={1.6}
          aria-hidden="true"
        />
        <span>CABIN</span>
      </button>

      {/* Dedicated Mute Button when audio is active */}
      {soundEnabled && (
        <button
          type="button"
          onClick={onMuteAll}
          aria-label="Mute all cockpit audio"
          className="inline-flex min-h-[38px] cursor-pointer items-center rounded-[5px] border border-[#E6E9EE] bg-white px-2.5 py-1.5 text-[11px] font-normal tracking-[0.06em] whitespace-nowrap text-[#6D7582] transition-colors duration-150 hover:border-[#E1251B]/35 hover:text-[#E1251B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E1251B]"
        >
          MUTE
        </button>
      )}
    </div>
  );
}
