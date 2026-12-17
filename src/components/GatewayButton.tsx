import type { GatewayLinkItem } from '../data/gatewayLinks';
import { ExternalArrowIcon, PlatformIcon } from './PlatformIcons';

interface GatewayButtonProps {
  item: GatewayLinkItem;
  delayClass: string;
  isActivated: boolean;
  onHoverStart: (item: GatewayLinkItem) => void;
  onHoverEnd: () => void;
  onSelect: (item: GatewayLinkItem) => void;
}

export function GatewayButton({
  item,
  delayClass,
  isActivated,
  onHoverStart,
  onHoverEnd,
  onSelect,
}: GatewayButtonProps) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={item.ariaLabel}
      onMouseEnter={() => onHoverStart(item)}
      onMouseLeave={onHoverEnd}
      onFocus={() => onHoverStart(item)}
      onBlur={onHoverEnd}
      onClick={() => onSelect(item)}
      className={`animate-gateway-up ${delayClass} group relative flex min-h-[78px] w-full items-center gap-4 rounded-[6px] border px-5 py-4 text-left transition-[transform,background-color,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[2px] active:translate-y-0 active:scale-[0.994] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E1251B] sm:min-h-[82px] sm:gap-5 sm:px-6 sm:py-[18px] ${
        isActivated
          ? 'border-[#E1251B]/45 bg-[#FFFDFD] shadow-[0_0_0_3px_rgba(225,37,27,0.08)]'
          : 'border-[#E7EAEE] bg-[#FCFCFD] hover:border-[#D3D8E1] hover:bg-white hover:shadow-[0_6px_20px_-14px_rgba(34,38,44,0.16)]'
      }`}
    >
      {/* Subtle cockpit index & illumination micro-indicator + platform icon */}
      <div className="flex shrink-0 items-center gap-3.5 sm:gap-4">
        <div className="flex flex-col items-center gap-1.5">
          <span
            aria-hidden="true"
            className={`text-[11.5px] font-normal tracking-[0.06em] tabular-nums transition-colors duration-200 ${
              isActivated ? 'text-[#E1251B]' : 'text-[#969EA9] group-hover:text-[#E1251B]'
            }`}
          >
            {item.index}
          </span>
          <span
            aria-hidden="true"
            className={`h-[2px] w-3.5 rounded-full transition-colors duration-200 ${
              isActivated ? 'bg-[#E1251B]' : 'bg-[#DFE3EA] group-hover:bg-[#E1251B]/80'
            }`}
          />
        </div>

        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[5px] border transition-colors duration-200 ${
            isActivated
              ? 'border-[#E1251B]/30 bg-[#FFF7F7] text-[#E1251B]'
              : 'border-[#ECEFF3] bg-white text-[#465159] group-hover:border-[#E1251B]/25 group-hover:text-[#E1251B]'
          }`}
        >
          <PlatformIcon id={item.id} className="h-[18px] w-[18px]" />
        </span>
      </div>

      {/* Control label & subtitle */}
      <div className="min-w-0 flex-1">
        <div className="text-[13.5px] font-medium tracking-[0.07em] text-[#22262C] transition-colors duration-200 group-hover:text-[#111418] sm:text-[14px]">
          {item.title}
        </div>
        <div className="mt-1 text-[13px] leading-[1.45] font-normal text-[#656D79] sm:text-[13.5px]">
          {item.subtitle}
        </div>
      </div>

      {/* Directional cockpit engage cue */}
      <span
        className={`shrink-0 transition-[transform,color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[1px] ${
          isActivated ? 'text-[#E1251B]' : 'text-[#A6AEB9] group-hover:text-[#E1251B]'
        }`}
      >
        <ExternalArrowIcon className="h-[17px] w-[17px]" />
      </span>
    </a>
  );
}
