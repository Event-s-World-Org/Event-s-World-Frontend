import { Injectable, computed, effect, inject, untracked } from '@angular/core';
import { AuthService, CurrentUserService, SignOutService } from '../../core/auth';

/**
 * What the layouts show about the signed-in user (avatar, name, "Mis eventos"). The session comes
 * from Supabase; names and `hasEvents` from `GET /api/v1/me`, loaded once per sign-in. Everything is
 * a signal, so menus change on sign-in and sign-out without reloading (US-014).
 */
@Injectable({ providedIn: 'root' })
export class LayoutAccount {
  readonly #auth = inject(AuthService);
  readonly #currentUser = inject(CurrentUserService);
  readonly #signOut = inject(SignOutService);

  readonly isSignedIn = this.#auth.isAuthenticated;

  /** A stored session is still being restored (browser only). */
  readonly restoring = this.#auth.restoring;

  readonly displayName = computed(() => {
    const profile = this.#currentUser.profile();
    const name = profile ? `${profile.firstNames} ${profile.lastNames}`.trim() : '';
    return name || this.email() || $localize`:@@account.fallbackName:Mi cuenta`;
  });

  readonly email = computed(
    () => this.#currentUser.profile()?.email ?? this.#auth.user()?.email ?? '',
  );

  /** "Mis eventos" is shown only to users who have at least one event (US-014). */
  readonly hasEvents = computed(() => this.#currentUser.profile()?.hasEvents ?? false);

  readonly isSuperAdmin = this.#currentUser.isSuperAdmin;

  constructor() {
    effect(() => {
      if (this.isSignedIn()) {
        untracked(() => void this.#currentUser.load());
      }
    });
  }

  signOut(): Promise<void> {
    return this.#signOut.signOut();
  }
}
