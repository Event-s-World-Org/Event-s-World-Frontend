import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { ChangeDetectionStrategy, Component, Signal, inject } from '@angular/core';
import { LucideLogOut } from '@lucide/angular';
import { Button, DrawerLayout, ThemeToggle } from '../../shared/ui';
import { LayoutAccount } from './layout-account';
import { NavLink } from './nav-link';
import { NavList } from './nav-list';

export interface ShellDrawerData {
  readonly title: string;
  readonly navLabel: string;
  readonly items: Signal<readonly NavLink[]>;
}

/**
 * Mobile navigation drawer of the organizer ("Más") and admin (☰) shells: the remaining links,
 * the "Modo oscuro" switch and "Cerrar sesión". It closes when a link is followed.
 */
@Component({
  selector: 'app-shell-drawer',
  imports: [Button, DrawerLayout, NavList, ThemeToggle, LucideLogOut],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './shell-drawer.html',
  styleUrl: './shell-drawer.css',
})
export class ShellDrawer {
  static readonly titleId = 'shell-drawer-title';

  protected readonly data = inject<ShellDrawerData>(DIALOG_DATA);
  protected readonly dialogRef = inject(DialogRef);
  protected readonly account = inject(LayoutAccount);
  protected readonly titleId = ShellDrawer.titleId;

  protected close(): void {
    this.dialogRef.close();
  }

  protected async signOut(): Promise<void> {
    this.close();
    await this.account.signOut();
  }
}
