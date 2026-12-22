import { Location } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { LucideArrowLeft } from '@lucide/angular';
import { PageTitleService } from '../../core/seo';
import { Button, ThemeToggle } from '../../shared/ui';
import { MAIN_CONTENT_ID, SkipLink } from '../shared/skip-link';

/**
 * Participant layout (PUB-05): a minimal header with a back arrow, the page title and ☾; no
 * navigation menu, because participants without an account only see their own registration.
 */
@Component({
  selector: 'app-participant-layout',
  imports: [Button, RouterOutlet, SkipLink, ThemeToggle, LucideArrowLeft],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex min-h-dvh flex-col' },
  templateUrl: './participant-layout.html',
  styleUrl: './participant-layout.css',
})
export class ParticipantLayout {
  readonly #location = inject(Location);
  readonly #router = inject(Router);

  protected readonly pageTitle = inject(PageTitleService).title;
  protected readonly mainId = MAIN_CONTENT_ID;

  /**
   * Goes back inside the app; when the page was opened directly (the personal link from the
   * email), there is nothing to go back to, so it goes to the home page.
   */
  protected back(): void {
    const state = this.#location.getState() as { navigationId?: number } | null;
    if ((state?.navigationId ?? 1) > 1) {
      this.#location.back();
    } else {
      void this.#router.navigateByUrl('/');
    }
  }
}
