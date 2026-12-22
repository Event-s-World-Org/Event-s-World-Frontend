import {
  LucideCalendarDays,
  LucideCompass,
  LucideLifeBuoy,
  LucidePlus,
  LucideScrollText,
  LucideShieldCheck,
  LucideTicket,
  LucideUserRound,
} from '@lucide/angular';
import { NavLink } from '../shared/nav-link';

/** Links of the public site (US-014, PUB-09). The same lists feed the ☰ drawer and the desktop header. */
export interface PublicLinks {
  /** Main navigation: drawer on mobile, header on desktop. */
  readonly main: readonly NavLink[];
  /** Account links of the avatar menu on desktop (signed-in users). */
  readonly account: readonly NavLink[];
  readonly legal: readonly NavLink[];
}

const explore: NavLink = {
  id: 'explore',
  label: $localize`:@@nav.explore:Explorar eventos`,
  icon: LucideCompass,
  link: '/',
  exact: true,
};
const recoverRegistration: NavLink = {
  id: 'recover-registration',
  label: $localize`:@@nav.recoverRegistration:Recuperar mi inscripción`,
  icon: LucideLifeBuoy,
  link: '/mi-inscripcion/recuperar',
};
const myRegistrations: NavLink = {
  id: 'my-registrations',
  label: $localize`:@@nav.myRegistrations:Mis inscripciones`,
  icon: LucideTicket,
  link: '/mis-inscripciones',
};
const myEvents: NavLink = {
  id: 'my-events',
  label: $localize`:@@nav.myEvents:Mis eventos`,
  icon: LucideCalendarDays,
  link: '/panel/eventos',
  exact: true,
};
const createEvent: NavLink = {
  id: 'create-event',
  label: $localize`:@@nav.createEvent:Crear evento`,
  icon: LucidePlus,
  link: '/panel/eventos/nuevo',
};
const profile: NavLink = {
  id: 'profile',
  label: $localize`:@@nav.profile:Mi perfil`,
  icon: LucideUserRound,
  link: '/panel/perfil',
};
const legal: readonly NavLink[] = [
  {
    id: 'terms',
    label: $localize`:@@nav.terms:Términos`,
    icon: LucideScrollText,
    link: '/legal/terminos',
  },
  {
    id: 'privacy',
    label: $localize`:@@nav.privacy:Privacidad`,
    icon: LucideShieldCheck,
    link: '/legal/privacidad',
  },
];

/**
 * Without a session: explore, recover a registration and create an event (which asks to sign in).
 * With a session: explore, my registrations, my events (only with events), create an event, profile.
 */
export function publicLinks(signedIn: boolean, hasEvents: boolean): PublicLinks {
  if (!signedIn) {
    return { main: [explore, recoverRegistration, createEvent], account: [], legal };
  }

  return {
    main: [explore, myRegistrations, ...(hasEvents ? [myEvents] : []), createEvent, profile],
    account: [myRegistrations, ...(hasEvents ? [myEvents] : []), profile],
    legal,
  };
}
