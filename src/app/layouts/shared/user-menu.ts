import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideDynamicIcon, LucideLogOut } from '@lucide/angular';
import { Avatar, Menu, MenuItem, MenuTrigger } from '../../shared/ui';
import { LayoutAccount } from './layout-account';
import { NavLink } from './nav-link';

/** The avatar in a header: a menu with the user's name and email, links and "Cerrar sesión". */
@Component({
  selector: 'app-user-menu',
  imports: [Avatar, Menu, MenuItem, MenuTrigger, RouterLink, LucideDynamicIcon, LucideLogOut],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './user-menu.html',
  styleUrl: './user-menu.css',
})
export class UserMenu {
  readonly links = input<readonly NavLink[]>([]);

  protected readonly account = inject(LayoutAccount);

  protected readonly triggerLabel = computed(
    () => $localize`:@@account.menuLabel:Cuenta: ${this.account.displayName()}:name:`,
  );

  protected signOut(): void {
    void this.account.signOut();
  }
}
