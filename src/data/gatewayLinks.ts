export type PlatformIconId = 'website' | 'registration' | 'instagram' | 'whatsapp';

export interface GatewayLinkItem {
  id: PlatformIconId;
  index: string;
  title: string;
  subtitle: string;
  href: string;
  ariaLabel: string;
  /** Decorative compass bearing displayed on the cockpit indicator when focused */
  bearing: number;
  /** Short waypoint label displayed on the interactive cockpit indicator */
  waypointLabel: string;
}

/**
 * OFFICIAL DESTINATION URLS
 * -------------------------
 * Update any `href` value below to change the target destination for that button.
 */
export const DESTINATION_URLS = {
  OFFICIAL_WEBSITE: 'https://airways-aviation-india.marketing-aviationacademy.workers.dev/',
  STUDENT_REGISTRATION:
    'https://docs.google.com/forms/d/e/1FAIpQLScekkHz2IyIjWSnen7cs_C1Sq4gFehv6NqtyM01ZbrHCF1ZlA/viewform',
  INSTAGRAM: 'https://www.instagram.com/airwaysaviation.in/?hl=en',
  WHATSAPP_CHANNEL: 'https://whatsapp.com/channel/0029VbEBhpA8PgsI7F1NMy0d',
} as const;

export const GATEWAY_LINKS: readonly GatewayLinkItem[] = [
  {
    id: 'website',
    index: '01',
    title: 'OFFICIAL WEBSITE',
    subtitle: 'Discover Airways Aviation Academy.',
    href: DESTINATION_URLS.OFFICIAL_WEBSITE,
    ariaLabel: 'Official Website — Discover Airways Aviation Academy (opens in a new tab)',
    bearing: 42,
    waypointLabel: 'WEB PORTAL',
  },
  {
    id: 'registration',
    index: '02',
    title: 'STUDENT REGISTRATION',
    subtitle: 'Register your interest and connect with our team.',
    href: DESTINATION_URLS.STUDENT_REGISTRATION,
    ariaLabel:
      'Student Registration — Register your interest and connect with our team (opens in a new tab)',
    bearing: 128,
    waypointLabel: 'ADMISSIONS',
  },
  {
    id: 'instagram',
    index: '03',
    title: 'INSTAGRAM',
    subtitle: 'Follow our aviation journey.',
    href: DESTINATION_URLS.INSTAGRAM,
    ariaLabel: 'Instagram — Follow our aviation journey (opens in a new tab)',
    bearing: 224,
    waypointLabel: 'FLIGHT LOG',
  },
  {
    id: 'whatsapp',
    index: '04',
    title: 'WHATSAPP CHANNEL',
    subtitle: 'Join our growing aviation community.',
    href: DESTINATION_URLS.WHATSAPP_CHANNEL,
    ariaLabel: 'WhatsApp Channel — Join our growing aviation community (opens in a new tab)',
    bearing: 312,
    waypointLabel: 'COMMUNITY',
  },
] as const;
