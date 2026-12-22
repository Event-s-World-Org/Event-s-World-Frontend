import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LucideMenu } from '@lucide/angular';
import { APP_NAME } from '../../core/seo';
import { Button, DialogService, ThemeToggle } from '../../shared/ui';
import { injectBrowserReady } from '../shared/browser-ready';
import { LayoutAccount } from '../shared/layout-account';
import { MAIN_CONTENT_ID } from '../shared/skip-link';
import { SkipLink } from '../shared/skip-link';
import { UserMenu } from '../shared/user-menu';
import { PublicMenu } from './public-menu';
import { publicLinks } from './public-links';

/**
 * Public layout (PUB-01, PUB-09): header with ☰, logo, ☾ and "Ingresar" or the avatar; on desktop
 * the menu links sit in the header. Footer with the legal links. Rendered on the server for the
 * public pages; the account part appears after hydration because the session is browser-only.
 */
@Component({
  selector: 'app-public-layout',
  imports: [
    Button,
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    SkipLink,
    ThemeToggle,
    UserMenu,
    LucideMenu,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex min-h-dvh flex-col' },
  templateUrl: './public-layout.html',
  styleUrl: './public-layout.css',
})
export class PublicLayout {
  readonly #dialog = inject(DialogService);

  protected readonly account = inject(LayoutAccount);
  protected readonly browserReady = injectBrowserReady();
  protected readonly appName = APP_NAME;
  protected readonly mainId = MAIN_CONTENT_ID;

  protected readonly links = computed(() =>
    publicLinks(this.account.isSignedIn(), this.account.hasEvents()),
  );

  /** Desktop header: the main links except "Mi perfil" (in the avatar menu). */
  protected readonly headerLinks = computed(() =>
    this.links().main.filter((link) => link.id !== 'profile'),
  );

  protected openMenu(): void {
    this.#dialog.openDrawer(PublicMenu, { side: 'left', ariaLabelledBy: PublicMenu.titleId });
  }
}
