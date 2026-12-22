import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Routes } from '@angular/router';
import { ParticipantLayout, PublicLayout } from '../../layouts';
import { provideIcons } from '../../shared/ui/icons';

@Component({
  selector: 'app-recover-link-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="p-6">
      <h1 i18n="@@participant.recover.title" class="text-2xl font-bold">
        Recuperar enlace de inscripción
      </h1>
    </section>
  `,
})
export class RecoverLinkPage {}

@Component({
  selector: 'app-my-registration-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="p-6">
      <h1 i18n="@@participant.myRegistration.title" class="text-2xl font-bold">Mi inscripción</h1>
    </section>
  `,
})
export class MyRegistrationPage {}

@Component({
  selector: 'app-my-registrations-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="p-6">
      <h1 i18n="@@participant.myRegistrations.title" class="text-2xl font-bold">
        Mis inscripciones
      </h1>
    </section>
  `,
})
export class MyRegistrationsPage {}

/**
 * Recovering a link and "Mis inscripciones" use the public layout; the personal-link page uses
 * the minimal participant layout (frontend.md §2). "recuperar" is declared before ":token".
 */
export const PARTICIPANT_ROUTES: Routes = [
  {
    path: '',
    component: PublicLayout,
    providers: [provideIcons()],
    children: [
      {
        path: 'mi-inscripcion/recuperar',
        component: RecoverLinkPage,
        title: $localize`:@@route.recoverLink:Recuperar mi inscripción`,
      },
      {
        path: 'mis-inscripciones',
        component: MyRegistrationsPage,
        title: $localize`:@@route.myRegistrations:Mis inscripciones`,
      },
    ],
  },
  {
    path: '',
    component: ParticipantLayout,
    providers: [provideIcons()],
    children: [
      {
        path: 'mi-inscripcion/:token',
        component: MyRegistrationPage,
        title: $localize`:@@route.myRegistration:Mi inscripción`,
      },
    ],
  },
];
