import { DialogRef } from '@angular/cdk/dialog';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideLogOut } from '@lucide/angular';
import { APP_NAME } from '../../core/seo';
import { Avatar, Button, DrawerLayout, ThemeToggle } from '../../shared/ui';
import { LayoutAccount } from '../shared/layout-account';
import { NavList } from '../shared/nav-list';
import { publicLinks } from './public-links';

/**
 * The public ☰ drawer (US-014, PUB-09 a/b). Focus is trapped while it is open, Escape closes it
 * and focus returns to ☰ (CDK Dialog). The links follow the session without reloading.
 */
@Component({
  selector: 'app-public-menu',
  imports: [Avatar, Button, DrawerLayout, NavList, RouterLink, ThemeToggle, LucideLogOut],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './public-menu.html',
  styleUrl: './public-menu.css',
})
export class PublicMenu {
  static readonly titleId = 'public-menu-title';

  protected readonly account = inject(LayoutAccount);
  protected readonly dialogRef = inject(DialogRef);
  protected readonly appName = APP_NAME;
  protected readonly titleId = PublicMenu.titleId;

  protected readonly links = computed(() =>
    publicLinks(this.account.isSignedIn(), this.account.hasEvents()),
  );

  protected close(): void {
    this.dialogRef.close();
  }

  protected async signOut(): Promise<void> {
    this.close();
    await this.account.signOut();
  }
}
