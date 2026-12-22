import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Routes } from '@angular/router';
import { PublicLayout } from '../../layouts';
import { provideIcons } from '../../shared/ui/icons';
import { ForbiddenPage } from './pages/forbidden-page';

@Component({
  selector: 'app-explore-events-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="p-6">
      <h1 i18n="@@public.explore.title" class="text-2xl font-bold">Explorar eventos</h1>
    </section>
  `,
})
export class ExploreEventsPage {}

@Component({
  selector: 'app-event-detail-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="p-6">
      <h1 i18n="@@public.eventDetail.title" class="text-2xl font-bold">Detalle del evento</h1>
      <p class="mt-2">{{ slug() }}</p>
    </section>
  `,
})
export class EventDetailPage {
  readonly slug = input<string>('');
}

@Component({
  selector: 'app-event-registration-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="p-6">
      <h1 i18n="@@public.registration.title" class="text-2xl font-bold">
        Formulario de inscripción
      </h1>
    </section>
  `,
})
export class EventRegistrationPage {}

@Component({
  selector: 'app-event-registration-done-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="p-6">
      <h1 i18n="@@public.registrationDone.title" class="text-2xl font-bold">Inscripción enviada</h1>
    </section>
  `,
})
export class EventRegistrationDonePage {}

@Component({
  selector: 'app-terms-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="p-6">
      <h1 i18n="@@public.terms.title" class="text-2xl font-bold">Términos y condiciones</h1>
    </section>
  `,
})
export class TermsPage {}

@Component({
  selector: 'app-privacy-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="p-6">
      <h1 i18n="@@public.privacy.title" class="text-2xl font-bold">Política de privacidad</h1>
    </section>
  `,
})
export class PrivacyPage {}

@Component({
  selector: 'app-not-found-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="p-6">
      <h1 i18n="@@public.notFound.title" class="text-2xl font-bold">Página no encontrada</h1>
    </section>
  `,
})
export class NotFoundPage {}

export const PUBLIC_ROUTES: Routes = [
  {
    path: '',
    component: PublicLayout,
    providers: [provideIcons()],
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: ExploreEventsPage,
        title: $localize`:@@route.explore:Explorar eventos`,
      },
      { path: '403', component: ForbiddenPage, title: $localize`:@@route.forbidden:Sin permiso` },
      {
        path: 'e/:slug',
        component: EventDetailPage,
        title: $localize`:@@route.eventDetail:Evento`,
      },
      {
        path: 'e/:slug/inscripcion',
        component: EventRegistrationPage,
        title: $localize`:@@route.registration:Inscripción`,
      },
      {
        path: 'e/:slug/inscripcion/listo',
        component: EventRegistrationDonePage,
        title: $localize`:@@route.registrationDone:Inscripción enviada`,
      },
      {
        path: 'legal/terminos',
        component: TermsPage,
        title: $localize`:@@route.terms:Términos y condiciones`,
      },
      {
        path: 'legal/privacidad',
        component: PrivacyPage,
        title: $localize`:@@route.privacy:Política de privacidad`,
      },
    ],
  },
];

/** Any unknown URL: "Página no encontrada" inside the public layout (SYS-01). */
export const NOT_FOUND_ROUTES: Routes = [
  {
    path: '',
    component: PublicLayout,
    providers: [provideIcons()],
    children: [
      {
        path: '',
        component: NotFoundPage,
        title: $localize`:@@route.notFound:Página no encontrada`,
      },
    ],
  },
];
