import {
  LucideCalendarDays,
  LucideLayoutDashboard,
  LucideReceiptText,
  LucideSettings,
  LucideUserRound,
  LucideUsers,
  LucideUsersRound,
} from '@lucide/angular';
import { NavLink } from '../shared/nav-link';

/** Organizer navigation (ORG-01, ORG-05): "Mis eventos" plus the items of the selected event. */
export interface OrganizerLinks {
  readonly myEvents: NavLink;
  readonly dashboard: NavLink;
  readonly payments: NavLink;
  readonly participants: NavLink;
  readonly teams: NavLink;
  readonly settings: NavLink;
  readonly profile: NavLink;
  /** Desktop sidebar, in the wireframe order. */
  readonly sidebar: readonly NavLink[];
}

const NO_EVENT_HINT = $localize`:@@nav.chooseEventFirst:Elige un evento en Mis eventos`;

/**
 * Event-scoped items point to the selected event and are disabled until one is selected.
 * "Equipos" (Team Splitter, `[Next]`) shows "próximamente" while its feature flag is off.
 */
export function organizerLinks(eventId: string | null, teamsEnabled: boolean): OrganizerLinks {
  const scoped = (
    id: string,
    label: string,
    icon: NavLink['icon'],
    path: string,
    exact = false,
  ): NavLink =>
    eventId
      ? { id, label, icon, link: `/panel/eventos/${eventId}${path}`, exact }
      : { id, label, icon, link: null, state: 'disabled', hint: NO_EVENT_HINT };

  const myEvents: NavLink = {
    id: 'my-events',
    label: $localize`:@@nav.myEvents:Mis eventos`,
    icon: LucideCalendarDays,
    link: '/panel/eventos',
    exact: true,
  };
  const dashboard = scoped(
    'dashboard',
    $localize`:@@nav.dashboard:Dashboard`,
    LucideLayoutDashboard,
    '',
    true,
  );
  const payments = scoped(
    'payments',
    $localize`:@@nav.payments:Revisión de pagos`,
    LucideReceiptText,
    '/pagos',
  );
  const participants = scoped(
    'participants',
    $localize`:@@nav.participants:Participantes`,
    LucideUsers,
    '/participantes',
  );
  const teamsLabel = $localize`:@@nav.teams:Equipos`;
  const teams: NavLink = teamsEnabled
    ? scoped('teams', teamsLabel, LucideUsersRound, '/equipos')
    : { id: 'teams', label: teamsLabel, icon: LucideUsersRound, link: null, state: 'soon' };
  const settings = scoped(
    'settings',
    $localize`:@@nav.settings:Configuración`,
    LucideSettings,
    '/configuracion',
  );
  const profile: NavLink = {
    id: 'profile',
    label: $localize`:@@nav.profile:Mi perfil`,
    icon: LucideUserRound,
    link: '/panel/perfil',
  };

  return {
    myEvents,
    dashboard,
    payments,
    participants,
    teams,
    settings,
    profile,
    sidebar: [myEvents, dashboard, payments, participants, teams, settings],
  };
}
