import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Routes } from '@angular/router';
import { AdminShell } from '../../layouts';
import { provideIcons } from '../../shared/ui/icons';

@Component({
  selector: 'app-admin-overview-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2 i18n="@@admin.overview.title" class="text-title font-semibold">
        Panel de administración
      </h2>
    </section>
  `,
})
export class AdminOverviewPage {}

@Component({
  selector: 'app-admin-events-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2 i18n="@@admin.events.title" class="text-title font-semibold">Gestión de eventos</h2>
    </section>
  `,
})
export class AdminEventsPage {}

@Component({
  selector: 'app-admin-users-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2 i18n="@@admin.users.title" class="text-title font-semibold">Gestión de usuarios</h2>
    </section>
  `,
})
export class AdminUsersPage {}

@Component({
  selector: 'app-admin-audit-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2 i18n="@@admin.audit.title" class="text-title font-semibold">Auditoría</h2>
    </section>
  `,
})
export class AdminAuditPage {}

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminShell,
    providers: [provideIcons()],
    children: [
      {
        path: '',
        component: AdminOverviewPage,
        title: $localize`:@@route.adminOverview:Panel de plataforma`,
      },
      {
        path: 'eventos',
        component: AdminEventsPage,
        title: $localize`:@@route.adminEvents:Eventos`,
      },
      {
        path: 'usuarios',
        component: AdminUsersPage,
        title: $localize`:@@route.adminUsers:Usuarios`,
      },
      {
        path: 'auditoria',
        component: AdminAuditPage,
        title: $localize`:@@route.adminAudit:Registro de auditoría`,
      },
    ],
  },
];
