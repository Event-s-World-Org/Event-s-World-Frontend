import { Injectable, computed, effect, inject, signal, untracked } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ReunearmeAPIService, MyEventSummary } from '../../core/api';
import { LayoutAccount } from '../shared/layout-account';

type LoadState = 'idle' | 'loading' | 'loaded' | 'failed';

/**
 * The organizer's events for the event selector (`GET /api/v1/me/events`), loaded once per
 * sign-in. Until that endpoint exists (US-019) or if it fails, the selector still works with the
 * event of the current page.
 */
@Injectable()
export class OrganizerEvents {
  readonly #api = inject(ReunearmeAPIService);
  readonly #account = inject(LayoutAccount);

  readonly #events = signal<readonly MyEventSummary[]>([]);
  readonly #state = signal<LoadState>('idle');

  readonly events = this.#events.asReadonly();
  readonly state = this.#state.asReadonly();
  readonly loading = computed(() => this.#state() === 'loading');

  constructor() {
    effect(() => {
      if (this.#account.isSignedIn()) {
        untracked(() => void this.load());
      } else {
        this.#events.set([]);
        this.#state.set('idle');
      }
    });
  }

  find(eventId: string | null): MyEventSummary | undefined {
    return eventId ? this.#events().find((event) => event.id === eventId) : undefined;
  }

  async load(): Promise<void> {
    if (this.#state() === 'loading' || this.#state() === 'loaded') {
      return;
    }
    this.#state.set('loading');
    try {
      this.#events.set(await firstValueFrom(this.#api.getMyEvents()));
      this.#state.set('loaded');
    } catch {
      this.#state.set('failed');
    }
  }
}
