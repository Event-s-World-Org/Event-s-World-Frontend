import { Injectable, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

export const APP_NAME = 'Reunearme';

/**
 * The title of the current page, from the `title` of the deepest active route. The organizer
 * and admin shells show it in their top bar, and the participant layout in its header.
 */
@Injectable({ providedIn: 'root' })
export class PageTitleService {
  readonly #title = signal('');

  /** The page title without the app name (empty when the route has none). */
  readonly title = this.#title.asReadonly();

  set(title: string): void {
    this.#title.set(title);
  }
}

/** Sets the document title as "Page · Reunearme" and publishes the page title. */
@Injectable()
export class AppTitleStrategy extends TitleStrategy {
  readonly #documentTitle = inject(Title);
  readonly #pageTitle = inject(PageTitleService);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const title = this.buildTitle(snapshot) ?? '';
    this.#pageTitle.set(title);
    this.#documentTitle.setTitle(title ? `${title} · ${APP_NAME}` : APP_NAME);
  }
}
