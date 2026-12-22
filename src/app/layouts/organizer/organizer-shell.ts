import { ChangeDetectionStrategy, Component, computed, inject, linkedSignal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LucideDynamicIcon, LucideEllipsis } from '@lucide/angular';
import { FeatureFlagService } from '../../core/config';
import { DialogService } from '../../shared/ui';
import { NavLink } from '../shared/nav-link';
import { injectRouteParam } from '../shared/route-params';
import { ShellDrawer, ShellDrawerData } from '../shared/shell-drawer';
import { ShellSidebar } from '../shared/shell-sidebar';
import { ShellTopbar } from '../shared/shell-topbar';
import { MAIN_CONTENT_ID, SkipLink } from '../shared/skip-link';
import { EventSelector } from './event-selector';
import { OrganizerEvents } from './organizer-events';
import { organizerLinks } from './organizer-links';

/**
 * Organizer shell (ORG-01..12). Desktop: sidebar with "Mis eventos", the items of the selected
 * event and "Perfil · Cerrar sesión". Mobile: bottom bar Dashboard · Pagos · Participantes · Más.
 * Event pages show the event selector above their content (ORG-05).
 *
 * The selected event is the one in the URL (`/panel/eventos/:id/...`); it is kept while visiting
 * pages without an event (e.g. the profile), so its items stay one tap away.
 */
@Component({
  selector: 'app-organizer-shell',
  imports: [
    EventSelector,
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    ShellSidebar,
    ShellTopbar,
    SkipLink,
    LucideDynamicIcon,
    LucideEllipsis,
  ],
  providers: [OrganizerEvents],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block min-h-dvh' },
  templateUrl: './organizer-shell.html',
  styleUrl: './organizer-shell.css',
})
export class OrganizerShell {
  readonly #dialog = inject(DialogService);
  readonly #flags = inject(FeatureFlagService);

  protected readonly mainId = MAIN_CONTENT_ID;
  protected readonly roleLabel = $localize`:@@shell.organizerRole:Organizador`;
  protected readonly navLabel = $localize`:@@shell.organizerNav:Menú del organizador`;

  /** The event of the current page, or null outside event pages. */
  protected readonly pageEventId = injectRouteParam('id');

  /** The last event visited: event items keep pointing to it on pages without an event. */
  protected readonly selectedEventId = linkedSignal<string | null, string | null>({
    source: this.pageEventId,
    computation: (id, previous) => id ?? previous?.value ?? null,
  });

  protected readonly links = computed(() =>
    organizerLinks(this.selectedEventId(), this.#flags.isEnabled('teamSplitter')),
  );

  protected readonly bottomBar = computed(() => {
    const links = this.links();
    return [
      links.dashboard,
      { ...links.payments, label: $localize`:@@nav.paymentsShort:Pagos` },
      links.participants,
    ] satisfies NavLink[];
  });

  protected readonly accountLinks = computed(() => [this.links().profile]);

  readonly #moreItems = computed(() => {
    const links = this.links();
    return [links.myEvents, links.settings, links.teams, links.profile];
  });

  protected openMore(): void {
    this.#dialog.openDrawer<void, ShellDrawerData, ShellDrawer>(ShellDrawer, {
      side: 'right',
      ariaLabelledBy: ShellDrawer.titleId,
      data: {
        title: $localize`:@@shell.more:Más`,
        navLabel: this.navLabel,
        items: this.#moreItems,
      },
    });
  }
}
