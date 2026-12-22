import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { APP_NAME } from '../../core/seo';
import { LayoutAccount } from './layout-account';
import { NavLink } from './nav-link';
import { NavList } from './nav-list';

/**
 * Desktop sidebar of the organizer and admin shells (ORG-01, ADM-01): logo, role label,
 * navigation and "Perfil · Cerrar sesión" at the bottom.
 */
@Component({
  selector: 'app-shell-sidebar',
  imports: [NavList, RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './shell-sidebar.html',
  styleUrl: './shell-sidebar.css',
})
export class ShellSidebar {
  readonly roleLabel = input.required<string>();
  readonly items = input.required<readonly NavLink[]>();
  readonly navLabel = input.required<string>();
  readonly homeLink = input('/');

  protected readonly account = inject(LayoutAccount);
  protected readonly appName = APP_NAME;

  protected signOut(): void {
    void this.account.signOut();
  }
}
