export const OFFICIAL_LOGO_PATH = '/assets/aistudio/images__1__521a170a.png';

interface AcademyLogoProps {
  size?: 'intro' | 'header';
  className?: string;
}

export function AcademyLogo({ size = 'header', className = '' }: AcademyLogoProps) {
  const sizeClass =
    size === 'intro'
      ? 'h-auto max-h-[54px] w-auto max-w-[260px] sm:max-h-[66px] sm:max-w-[320px]'
      : 'h-auto max-h-[38px] w-auto max-w-[190px] sm:max-h-[44px] sm:max-w-[230px]';

  return (
    <img
      src={OFFICIAL_LOGO_PATH}
      alt="Airways Aviation Academy"
      referrerPolicy="no-referrer"
      decoding="async"
      className={`block select-none object-contain ${sizeClass} ${className}`}
    />
  );
}
