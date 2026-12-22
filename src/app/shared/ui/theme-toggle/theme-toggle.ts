import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { LucideMoon, LucideSun } from '@lucide/angular';
import { ThemeService } from '../../../core/theme';
import { Button } from '../button/button';
import { Tooltip } from '../tooltip/tooltip';

/**
 * The ☾ theme toggle that every layout shows (NFR-01.2). `icon`: a square button for headers.
 * `switch`: a "Modo oscuro" row for menus and drawers (PUB-09). Choosing a theme stores it as an
 * explicit preference; until then the system preference applies.
 *
 * The icon is chosen with the `dark` class (CSS), not in the template, so the server render and the
 * first browser render are identical and hydration never sees a different icon.
 */
@Component({
  selector: 'app-theme-toggle',
  imports: [Button, Tooltip, LucideMoon, LucideSun],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './theme-toggle.html',
  styleUrl: './theme-toggle.css',
})
export class ThemeToggle {
  readonly variant = input<'icon' | 'switch'>('icon');

  protected readonly theme = inject(ThemeService);

  protected readonly label = computed(() =>
    this.theme.isDark()
      ? $localize`:@@theme.toLight:Cambiar a tema claro`
      : $localize`:@@theme.toDark:Cambiar a tema oscuro`,
  );

  protected toggle(): void {
    this.theme.setPreference(this.theme.isDark() ? 'light' : 'dark');
  }
}
