import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { PageTitleService } from '../../core/seo';
import { ThemeToggle } from '../../shared/ui';
import { NavLink } from './nav-link';
import { ShellActionsService } from './shell-actions';
import { UserMenu } from './user-menu';

/**
 * Top bar of the organizer and admin shells (ORG-01, ADM-01): page title, the page's own actions
 * (e.g. its search field, from `<ng-template appShellActions>`), ☾ and the avatar menu. Content
 * projected before the title (the mobile ☰) shows on its left.
 */
@Component({
  selector: 'app-shell-topbar',
  imports: [NgTemplateOutlet, ThemeToggle, UserMenu],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './shell-topbar.html',
  styleUrl: './shell-topbar.css',
})
export class ShellTopbar {
  readonly accountLinks = input<readonly NavLink[]>([]);

  protected readonly pageTitle = inject(PageTitleService).title;
  protected readonly actions = inject(ShellActionsService).template;
}
