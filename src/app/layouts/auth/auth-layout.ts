import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { APP_NAME } from '../../core/seo';
import { ThemeToggle } from '../../shared/ui';
import { MAIN_CONTENT_ID, SkipLink } from '../shared/skip-link';

/**
 * Auth layout (AUT-01..04): logo and ☾ on top, the page in a centered card that is 440 px wide on
 * desktop and full width on mobile.
 */
@Component({
  selector: 'app-auth-layout',
  imports: [RouterLink, RouterOutlet, SkipLink, ThemeToggle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex min-h-dvh flex-col' },
  templateUrl: './auth-layout.html',
  styleUrl: './auth-layout.css',
})
export class AuthLayout {
  protected readonly appName = APP_NAME;
  protected readonly mainId = MAIN_CONTENT_ID;
}
