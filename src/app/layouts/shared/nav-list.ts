import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideDynamicIcon } from '@lucide/angular';
import { NavLink } from './nav-link';

/**
 * Vertical navigation (sidebars and drawers). The current page is marked with `aria-current`.
 * Disabled and "próximamente" entries are not links, so they can never be navigated.
 */
@Component({
  selector: 'app-nav-list',
  imports: [RouterLink, RouterLinkActive, LucideDynamicIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './nav-list.html',
  styleUrl: './nav-list.css',
})
export class NavList {
  readonly items = input.required<readonly NavLink[]>();

  /** Emitted when a link is followed (drawers close on it). */
  readonly navigate = output<void>();
}
