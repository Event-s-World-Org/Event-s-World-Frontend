import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';
import { CurrentUserService } from './current-user.service';

/** "Cerrar sesión" from any layout: ends the Supabase session, forgets the profile, goes home. */
@Injectable({ providedIn: 'root' })
export class SignOutService {
  readonly #auth = inject(AuthService);
  readonly #currentUser = inject(CurrentUserService);
  readonly #router = inject(Router);

  async signOut(): Promise<void> {
    await this.#auth.signOut();
    this.#currentUser.clear();
    await this.#router.navigateByUrl('/');
  }
}
