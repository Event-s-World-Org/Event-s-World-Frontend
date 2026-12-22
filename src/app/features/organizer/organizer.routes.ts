import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Routes } from '@angular/router';
import { OrganizerShell } from '../../layouts';
import { provideIcons } from '../../shared/ui/icons';

@Component({
  selector: 'app-my-events-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2 i18n="@@organizer.myEvents.title" class="text-title font-semibold">Mis eventos</h2>
    </section>
  `,
})
export class MyEventsPage {}

@Component({
  selector: 'app-event-wizard-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2 i18n="@@organizer.eventWizard.title" class="text-title font-semibold">
        Configurar evento
      </h2>
    </section>
  `,
})
export class EventWizardPage {}

@Component({
  selector: 'app-event-dashboard-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2 i18n="@@organizer.dashboard.title" class="text-title font-semibold">Panel del evento</h2>
    </section>
  `,
})
export class EventDashboardPage {}

@Component({
  selector: 'app-participants-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2 i18n="@@organizer.participants.title" class="text-title font-semibold">Participantes</h2>
    </section>
  `,
})
export class ParticipantsPage {}

@Component({
  selector: 'app-participant-detail-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2 i18n="@@organizer.participantDetail.title" class="text-title font-semibold">
        Detalle de participante
      </h2>
    </section>
  `,
})
export class ParticipantDetailPage {}

@Component({
  selector: 'app-payment-review-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2 i18n="@@organizer.payments.title" class="text-title font-semibold">Revisión de pagos</h2>
    </section>
  `,
})
export class PaymentReviewPage {}

@Component({
  selector: 'app-in-person-registration-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2 i18n="@@organizer.inPerson.title" class="text-title font-semibold">
        Inscripción presencial
      </h2>
    </section>
  `,
})
export class InPersonRegistrationPage {}

@Component({
  selector: 'app-event-settings-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2 i18n="@@organizer.settings.title" class="text-title font-semibold">
        Configuración del evento
      </h2>
    </section>
  `,
})
export class EventSettingsPage {}

@Component({
  selector: 'app-profile-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2 i18n="@@organizer.profile.title" class="text-title font-semibold">Mi perfil</h2>
    </section>
  `,
})
export class ProfilePage {}

export const ORGANIZER_ROUTES: Routes = [
  {
    path: '',
    component: OrganizerShell,
    providers: [provideIcons()],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'eventos' },
      { path: 'eventos', component: MyEventsPage, title: $localize`:@@route.myEvents:Mis eventos` },
      {
        path: 'eventos/nuevo',
        component: EventWizardPage,
        title: $localize`:@@route.newEvent:Nuevo evento`,
      },
      {
        path: 'eventos/:id/editar',
        component: EventWizardPage,
        title: $localize`:@@route.editEvent:Editar evento`,
      },
      {
        path: 'eventos/:id',
        component: EventDashboardPage,
        title: $localize`:@@route.dashboard:Dashboard`,
      },
      {
        path: 'eventos/:id/participantes',
        component: ParticipantsPage,
        title: $localize`:@@route.participants:Participantes`,
      },
      {
        path: 'eventos/:id/participantes/:pid',
        component: ParticipantDetailPage,
        title: $localize`:@@route.participantDetail:Detalle de participante`,
      },
      {
        path: 'eventos/:id/pagos',
        component: PaymentReviewPage,
        title: $localize`:@@route.payments:Revisión de pagos`,
      },
      {
        path: 'eventos/:id/presencial',
        component: InPersonRegistrationPage,
        title: $localize`:@@route.inPerson:Inscripción presencial`,
      },
      {
        path: 'eventos/:id/configuracion',
        component: EventSettingsPage,
        title: $localize`:@@route.settings:Configuración`,
      },
      { path: 'perfil', component: ProfilePage, title: $localize`:@@route.profile:Mi perfil` },
    ],
  },
];
