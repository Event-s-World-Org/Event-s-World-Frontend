import type { LucideIconInput } from '@lucide/angular';

/**
 * One navigation entry of a sidebar, bottom bar or drawer.
 * - `enabled`: a link;
 * - `disabled`: shown but not navigable, with the reason in `hint` (e.g. no event selected);
 * - `soon`: a `[Next]` feature behind a flag, shown as "próximamente".
 */
export interface NavLink {
  readonly label: string;
  readonly icon: LucideIconInput;
  readonly link: string | null;
  /** Active only on this exact URL (e.g. "Mis eventos" is not active inside an event). */
  readonly exact?: boolean;
  readonly state?: 'enabled' | 'disabled' | 'soon';
  readonly hint?: string;
  /** Stable hook for tests and analytics. */
  readonly id: string;
}
