import type { ServiceId } from '../data/content';

export type AppRoute =
  | { page: 'home' }
  | { page: 'service'; serviceId: ServiceId }
  | { page: 'about' }
  | { page: 'team' }
  | { page: 'contact' };

export type TopNavSection = 'home' | 'services' | 'about' | 'contact';

const VALID_SERVICE_IDS: ReadonlySet<string> = new Set<ServiceId>([
  'speech-therapy',
  'occupational-therapy',
  'aba-therapy',
  'preschool-program',
  'special-school',
]);

export function isValidServiceId(value: string): value is ServiceId {
  return VALID_SERVICE_IDS.has(value);
}

/**
 * Parses a URL hash string (e.g. "#/services/speech-therapy", "#/team") into a typed AppRoute.
 */
export function parseHashRoute(rawHash: string): AppRoute {
  const cleaned = rawHash.replace(/^#\/?/, '').replace(/\/+$/, '').trim();
  if (!cleaned || cleaned === 'home') {
    return { page: 'home' };
  }
  if (cleaned === 'about') {
    return { page: 'about' };
  }
  if (cleaned === 'team' || cleaned === 'our-team') {
    return { page: 'team' };
  }
  if (cleaned === 'contact') {
    return { page: 'contact' };
  }
  if (cleaned.startsWith('services/')) {
    const id = cleaned.slice('services/'.length);
    if (isValidServiceId(id)) {
      return { page: 'service', serviceId: id };
    }
  }
  return { page: 'home' };
}

/**
 * Converts a typed AppRoute into a canonical hash URL.
 */
export function routeToHash(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'service':
      return `#/services/${route.serviceId}`;
    case 'about':
      return '#/about';
    case 'team':
      return '#/team';
    case 'contact':
      return '#/contact';
  }
}

/**
 * Maps any active route to its parent top-level navbar item.
 */
export function getTopNavSection(route: AppRoute): TopNavSection {
  switch (route.page) {
    case 'home':
      return 'home';
    case 'service':
      return 'services';
    case 'about':
    case 'team':
      return 'about';
    case 'contact':
      return 'contact';
  }
}
