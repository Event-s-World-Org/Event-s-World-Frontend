import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

/** The id of the `<main>` element in every layout. */
export const MAIN_CONTENT_ID = 'main-content';

/**
 * "Saltar al contenido": the first focusable element of every layout. Hidden until focused; it
 * moves focus to `<main>` (which has `tabindex="-1"`) without changing the URL.
 */
@Component({
  selector: 'app-skip-link',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './skip-link.html',
  styleUrl: './skip-link.css',
})
export class SkipLink {
  readonly #document = inject(DOCUMENT);

  protected readonly target = `#${MAIN_CONTENT_ID}`;

  protected skip(event: Event): void {
    event.preventDefault();
    // Focusing scrolls <main> into view as well.
    this.#document.getElementById(MAIN_CONTENT_ID)?.focus();
  }
}
