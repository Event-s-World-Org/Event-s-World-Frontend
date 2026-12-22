import { Directive, Injectable, OnDestroy, TemplateRef, inject, signal } from '@angular/core';

/** The page actions the organizer and admin top bars show next to the title. */
@Injectable({ providedIn: 'root' })
export class ShellActionsService {
  readonly #template = signal<TemplateRef<unknown> | null>(null);

  readonly template = this.#template.asReadonly();

  set(template: TemplateRef<unknown>): void {
    this.#template.set(template);
  }

  clear(template: TemplateRef<unknown>): void {
    if (this.#template() === template) {
      this.#template.set(null);
    }
  }
}

/**
 * Puts page content in the shell's top bar, for example a page's search field:
 *
 * ```html
 * <ng-template appShellActions>
 *   <app-text-field label="Buscar participante o código" … />
 * </ng-template>
 * ```
 *
 * It is removed when the page is destroyed.
 */
@Directive({ selector: 'ng-template[appShellActions]' })
export class ShellActions implements OnDestroy {
  readonly #template = inject(TemplateRef);
  readonly #actions = inject(ShellActionsService);

  constructor() {
    this.#actions.set(this.#template);
  }

  ngOnDestroy(): void {
    this.#actions.clear(this.#template);
  }
}
