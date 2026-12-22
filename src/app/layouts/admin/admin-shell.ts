import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  LucideCalendarDays,
  LucideLayoutDashboard,
  LucideMenu,
  LucideScrollText,
  LucideUserRound,
  LucideUsers,
} from '@lucide/angular';
import { Button, DialogService } from '../../shared/ui';
import { NavLink } from '../shared/nav-link';
import { ShellDrawer, ShellDrawerData } from '../shared/shell-drawer';
import { ShellSidebar } from '../shared/shell-sidebar';
import { ShellTopbar } from '../shared/shell-topbar';
import { MAIN_CONTENT_ID, SkipLink } from '../shared/skip-link';

const ADMIN_LINKS: readonly NavLink[] = [
  {
    id: 'overview',
    label: $localize`:@@nav.adminOverview:Panel`,
    icon: LucideLayoutDashboard,
    link: '/admin',
    exact: true,
  },
  {
    id: 'events',
    label: $localize`:@@nav.adminEvents:Eventos`,
    icon: LucideCalendarDays,
    link: '/admin/eventos',
  },
  {
    id: 'users',
    label: $localize`:@@nav.adminUsers:Usuarios`,
    icon: LucideUsers,
    link: '/admin/usuarios',
  },
  {
    id: 'audit',
    label: $localize`:@@nav.adminAudit:Auditoría`,
    icon: LucideScrollText,
    link: '/admin/auditoria',
  },
];

const PROFILE_LINK: NavLink = {
  id: 'profile',
  label: $localize`:@@nav.profile:Mi perfil`,
  icon: LucideUserRound,
  link: '/panel/perfil',
};

/**
 * Admin shell (ADM-01..04): sidebar Panel · Eventos · Usuarios · Auditoría on desktop; on mobile
 * (no wireframe) the same items in a ☰ drawer, so no page needs horizontal scrolling.
 */
@Component({
  selector: 'app-admin-shell',
  imports: [Button, RouterOutlet, ShellSidebar, ShellTopbar, SkipLink, LucideMenu],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block min-h-dvh' },
  templateUrl: './admin-shell.html',
  styleUrl: './admin-shell.css',
})
export class AdminShell {
  readonly #dialog = inject(DialogService);

  protected readonly mainId = MAIN_CONTENT_ID;
  protected readonly links = ADMIN_LINKS;
  protected readonly accountLinks = [PROFILE_LINK];
  protected readonly roleLabel = $localize`:@@shell.adminRole:Super Admin`;
  protected readonly navLabel = $localize`:@@shell.adminNav:Menú de administración`;

  readonly #drawerItems = signal<readonly NavLink[]>([...ADMIN_LINKS, PROFILE_LINK]).asReadonly();

  protected openMenu(): void {
    this.#dialog.openDrawer<void, ShellDrawerData, ShellDrawer>(ShellDrawer, {
      side: 'left',
      ariaLabelledBy: ShellDrawer.titleId,
      data: { title: this.roleLabel, navLabel: this.navLabel, items: this.#drawerItems },
    });
  }
}
