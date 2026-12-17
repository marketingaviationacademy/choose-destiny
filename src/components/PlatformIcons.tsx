import type { PlatformIconId } from '../data/gatewayLinks';

interface PlatformIconProps {
  id: PlatformIconId;
  className?: string;
}

export function PlatformIcon({ id, className = 'h-[18px] w-[18px]' }: PlatformIconProps) {
  switch (id) {
    case 'website':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <circle cx="12" cy="12" r="9.25" />
          <path d="M2.75 12h18.5" />
          <path d="M12 2.75a14.2 14.2 0 0 1 3.7 9.25 14.2 14.2 0 0 1-3.7 9.25 14.2 14.2 0 0 1-3.7-9.25A14.2 14.2 0 0 1 12 2.75Z" />
        </svg>
      );

    case 'registration':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M14.5 3.25H7.25A2.25 2.25 0 0 0 5 5.5v13a2.25 2.25 0 0 0 2.25 2.25h9.5A2.25 2.25 0 0 0 19 18.5V7.75L14.5 3.25Z" />
          <path d="M14.25 3.25V8H19" />
          <path d="M8.75 12.25h6.5" />
          <path d="M8.75 15.75h4.25" />
        </svg>
      );

    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="4.75" />
          <circle cx="12" cy="12" r="4.1" />
          <circle cx="17.15" cy="6.85" r="0.7" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'whatsapp':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M12 3.25a8.75 8.75 0 0 0-7.55 13.18L3.5 20.5l4.22-.92A8.75 8.75 0 1 0 12 3.25Z" />
          <path d="M9.35 8.95c.2-.42.42-.43.65-.44.18 0 .38 0 .56.42.22.5.73 1.72.8 1.85.07.12.11.27.02.43-.08.16-.13.26-.26.4-.13.14-.27.32-.39.43-.13.12-.27.25-.12.5.15.25.67 1.1 1.44 1.77.99.87 1.82 1.14 2.08 1.27.25.12.4.1.55-.06.15-.17.64-.73.81-.98.17-.25.34-.21.57-.12.23.08 1.48.69 1.73.82.25.12.42.19.48.29.06.1.06.6-.15 1.17-.21.57-1.22 1.1-1.69 1.16-.44.06-.99.09-1.6-.1-.37-.11-.85-.27-1.46-.53-2.57-1.09-4.25-3.68-4.38-3.85-.13-.17-1.04-1.37-1.04-2.61 0-1.24.66-1.85.9-2.11Z" />
        </svg>
      );
  }
}

export function ExternalArrowIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5.75 14.25L14.25 5.75" />
      <path d="M7.5 5.75H14.25V12.5" />
    </svg>
  );
}
