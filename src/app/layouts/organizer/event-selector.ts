import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LucideCalendarDays, LucideCheck, LucideChevronDown } from '@lucide/angular';
import { Menu, MenuItem, MenuTrigger, StatusBadge } from '../../shared/ui';
import { OrganizerEvents } from './organizer-events';

/**
 * The event selector above the event pages (ORG-05): "Evento", a dropdown with the organizer's
 * events and the status badge of the current one. Choosing another event keeps the same section
 * (for example from the payments of one event to the payments of another).
 */
@Component({
  selector: 'app-event-selector',
  imports: [
    Menu,
    MenuItem,
    MenuTrigger,
    RouterLink,
    StatusBadge,
    LucideCalendarDays,
    LucideCheck,
    LucideChevronDown,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './event-selector.html',
  styleUrl: './event-selector.css',
})
export class EventSelector {
  readonly eventId = input.required<string>();

  readonly #router = inject(Router);
  protected readonly events = inject(OrganizerEvents);

  protected readonly current = computed(() => this.events.find(this.eventId()));

  protected readonly label = computed(() => {
    const current = this.current();
    if (current) {
      return current.title;
    }
    return this.events.loading()
      ? $localize`:@@eventSelector.loading:Cargando eventos…`
      : $localize`:@@eventSelector.current:Evento seleccionado`;
  });

  protected select(eventId: string): void {
    const url = this.#router.url.split(/[?#]/)[0];
    const section = url.replace(/^\/panel\/eventos\/[^/]+/, '');
    void this.#router.navigateByUrl(`/panel/eventos/${eventId}${section}`);
  }
}
