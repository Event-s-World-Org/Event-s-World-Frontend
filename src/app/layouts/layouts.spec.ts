import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { Routes, TitleStrategy, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';
import { ReunearmeAPIService, MyEventSummary } from '../core/api';
import { FeatureFlagService } from '../core/config';
import { AppTitleStrategy, PageTitleService } from '../core/seo';
import { provideIcons } from '../shared/ui/icons';
import { AdminShell } from './admin/admin-shell';
import { AuthLayout } from './auth/auth-layout';
import { OrganizerShell } from './organizer/organizer-shell';
import { ParticipantLayout } from './participant/participant-layout';
import { PublicLayout } from './public/public-layout';
import { LayoutAccount } from './shared/layout-account';
import { MAIN_CONTENT_ID } from './shared/skip-link';

@Component({ changeDetection: ChangeDetectionStrategy.OnPush, template: '<p>Contenido</p>' })
class StubPage {}

const EVENT_ID = '3f2b1c9e-0000-4000-8000-000000000001';

const ROUTES: Routes = [
  {
    path: '',
    component: PublicLayout,
    children: [{ path: '', component: StubPage, title: 'Explorar eventos' }],
  },
  {
    path: 'mi-inscripcion/:token',
    component: ParticipantLayout,
    children: [{ path: '', component: StubPage, title: 'Mi inscripción' }],
  },
  {
    path: 'login',
    component: AuthLayout,
    children: [{ path: '', component: StubPage, title: 'Ingresar' }],
  },
  {
    path: 'panel',
    component: OrganizerShell,
    children: [
      { path: 'eventos', component: StubPage, title: 'Mis eventos' },
      { path: 'eventos/:id', component: StubPage, title: 'Dashboard' },
      { path: 'eventos/:id/pagos', component: StubPage, title: 'Revisión de pagos' },
      { path: 'perfil', component: StubPage, title: 'Mi perfil' },
    ],
  },
  {
    path: 'admin',
    component: AdminShell,
    children: [{ path: 'usuarios', component: StubPage, title: 'Usuarios' }],
  },
];

function fakeAccount(signedIn = false, hasEvents = false) {
  return {
    isSignedIn: signal(signedIn),
    restoring: signal(false),
    displayName: signal(signedIn ? 'María Choque' : 'Mi cuenta'),
    email: signal(signedIn ? 'maria@example.com' : ''),
    hasEvents: signal(hasEvents),
    isSuperAdmin: signal(false),
    signOut: vi.fn().mockResolvedValue(undefined),
  };
}

const EVENTS: MyEventSummary[] = [
  {
    id: EVENT_ID,
    slug: 'feria',
    title: 'Feria de Ciencias',
    status: 'published',
  } as MyEventSummary,
  {
    id: 'other-event',
    slug: 'congreso',
    title: 'Congreso Andino',
    status: 'draft',
  } as MyEventSummary,
];

async function open(
  url: string,
  options: { signedIn?: boolean; hasEvents?: boolean; teams?: boolean } = {},
) {
  const account = fakeAccount(options.signedIn ?? false, options.hasEvents ?? false);
  TestBed.configureTestingModule({
    providers: [
      provideRouter(ROUTES),
      provideIcons(),
      { provide: TitleStrategy, useClass: AppTitleStrategy },
      { provide: LayoutAccount, useValue: account },
      { provide: ReunearmeAPIService, useValue: { getMyEvents: () => of(EVENTS) } },
      { provide: FeatureFlagService, useValue: { isEnabled: () => options.teams ?? false } },
    ],
  });
  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl(url);
  await harness.fixture.whenStable();
  harness.detectChanges();
  return { harness, account };
}

const overlay = () => document.querySelector('.cdk-overlay-container') as HTMLElement;
const nav = (root: ParentNode, id: string) =>
  root.querySelector(`[data-nav="${id}"]`) as HTMLElement | null;

afterEach(() => {
  overlay()?.replaceChildren();
  document.documentElement.classList.remove('dark');
});

describe('every layout', () => {
  it.each(['/', '/mi-inscripcion/abc', '/login', '/panel/eventos', '/admin/usuarios'])(
    '%s has a skip link that moves focus to main',
    async (url) => {
      const { harness } = await open(url);
      const root = harness.fixture.nativeElement as HTMLElement;
      const skip = root.querySelector('app-skip-link a') as HTMLAnchorElement;
      const main = root.querySelector(`#${MAIN_CONTENT_ID}`) as HTMLElement;

      expect(main.tagName).toBe('MAIN');
      expect(main.getAttribute('tabindex')).toBe('-1');
      skip.click();
      expect(document.activeElement).toBe(main);
    },
  );

  it.each(['/', '/mi-inscripcion/abc', '/login', '/panel/eventos', '/admin/usuarios'])(
    '%s has a theme toggle that switches the dark class',
    async (url) => {
      const { harness } = await open(url);
      const root = harness.fixture.nativeElement as HTMLElement;
      const toggle = root.querySelector('[data-theme-toggle]') as HTMLButtonElement;
      const wasDark = document.documentElement.classList.contains('dark');

      toggle.click();
      harness.detectChanges();
      await harness.fixture.whenStable();
      expect(document.documentElement.classList.contains('dark')).toBe(!wasDark);
    },
  );
});

describe('page titles', () => {
  it('set the document title and the shell heading from the route title', async () => {
    const { harness } = await open(`/panel/eventos/${EVENT_ID}/pagos`, { signedIn: true });
    const root = harness.fixture.nativeElement as HTMLElement;

    expect(TestBed.inject(Title).getTitle()).toBe('Revisión de pagos · Reunearme');
    expect(TestBed.inject(PageTitleService).title()).toBe('Revisión de pagos');
    expect(root.querySelector('h1[data-page-title]')?.textContent?.trim()).toBe(
      'Revisión de pagos',
    );
  });

  it('show the page title in the participant header', async () => {
    const { harness } = await open('/mi-inscripcion/abc');
    const root = harness.fixture.nativeElement as HTMLElement;

    expect(root.querySelector('[data-page-title]')?.textContent?.trim()).toBe('Mi inscripción');
    expect(root.querySelector('[data-back]')).not.toBeNull();
  });
});

describe('PublicLayout (US-014)', () => {
  it('shows "Ingresar" to anonymous visitors', async () => {
    const { harness } = await open('/');
    const root = harness.fixture.nativeElement as HTMLElement;

    expect(nav(root, 'sign-in')?.getAttribute('href')).toBe('/login');
    expect(root.querySelector('[data-user-menu]')).toBeNull();
  });

  it('shows the avatar menu once signed in', async () => {
    const { harness } = await open('/', { signedIn: true });
    const root = harness.fixture.nativeElement as HTMLElement;

    expect(nav(root, 'sign-in')).toBeNull();
    expect(root.querySelector('[data-user-menu]')?.getAttribute('aria-label')).toContain(
      'María Choque',
    );
  });

  it('hides the account part while the stored session is restored', async () => {
    const { harness, account } = await open('/');
    const root = harness.fixture.nativeElement as HTMLElement;

    account.restoring.set(true);
    harness.detectChanges();
    expect(nav(root, 'sign-in')).toBeNull();
  });

  it('the ☰ menu lists the anonymous links and sign-in buttons', async () => {
    const { harness } = await open('/');
    const root = harness.fixture.nativeElement as HTMLElement;

    (root.querySelector('[data-open-menu]') as HTMLButtonElement).click();
    harness.detectChanges();
    const drawer = overlay().querySelector('app-public-menu') as HTMLElement;
    const ids = [...drawer.querySelectorAll('[data-nav]')].map((el) => el.getAttribute('data-nav'));

    expect(ids).toEqual([
      'explore',
      'recover-registration',
      'create-event',
      'terms',
      'privacy',
      'sign-in',
      'sign-up',
    ]);
    expect(drawer.querySelector('[role="switch"]')).not.toBeNull();
  });

  it('the ☰ menu of a signed-in user without events has no "Mis eventos"', async () => {
    const { harness } = await open('/', { signedIn: true });
    const root = harness.fixture.nativeElement as HTMLElement;

    (root.querySelector('[data-open-menu]') as HTMLButtonElement).click();
    harness.detectChanges();
    const drawer = overlay().querySelector('app-public-menu') as HTMLElement;
    const ids = [...drawer.querySelectorAll('[data-nav]')].map((el) => el.getAttribute('data-nav'));

    expect(drawer.querySelector('[data-menu-user]')?.textContent).toContain('maria@example.com');
    expect(ids).toEqual([
      'explore',
      'my-registrations',
      'create-event',
      'profile',
      'terms',
      'privacy',
    ]);
    expect(drawer.querySelector('[data-sign-out]')).not.toBeNull();
  });

  it('the ☰ menu shows "Mis eventos" to users with events', async () => {
    const { harness } = await open('/', { signedIn: true, hasEvents: true });
    const root = harness.fixture.nativeElement as HTMLElement;

    (root.querySelector('[data-open-menu]') as HTMLButtonElement).click();
    harness.detectChanges();

    expect(nav(overlay(), 'my-events')?.getAttribute('href')).toBe('/panel/eventos');
  });
});

describe('OrganizerShell', () => {
  it('disables the event items until an event is selected', async () => {
    const { harness } = await open('/panel/eventos', { signedIn: true });
    const sidebar = harness.fixture.nativeElement.querySelector('app-shell-sidebar') as HTMLElement;

    for (const id of ['dashboard', 'payments', 'participants', 'settings']) {
      const item = nav(sidebar, id) as HTMLElement;
      expect(item.tagName).toBe('SPAN');
      expect(item.getAttribute('aria-disabled')).toBe('true');
    }
    expect(nav(sidebar, 'my-events')?.tagName).toBe('A');
    expect(harness.fixture.nativeElement.querySelector('app-event-selector')).toBeNull();
  });

  it('links the event items to the selected event and marks the current page', async () => {
    const { harness } = await open(`/panel/eventos/${EVENT_ID}/pagos`, { signedIn: true });
    const sidebar = harness.fixture.nativeElement.querySelector('app-shell-sidebar') as HTMLElement;

    expect(nav(sidebar, 'dashboard')?.getAttribute('href')).toBe(`/panel/eventos/${EVENT_ID}`);
    expect(nav(sidebar, 'participants')?.getAttribute('href')).toBe(
      `/panel/eventos/${EVENT_ID}/participantes`,
    );
    expect(nav(sidebar, 'payments')?.getAttribute('aria-current')).toBe('page');
  });

  it('keeps the selected event on pages without an event', async () => {
    const { harness } = await open(`/panel/eventos/${EVENT_ID}`, { signedIn: true });
    await harness.navigateByUrl('/panel/perfil');
    harness.detectChanges();
    const sidebar = harness.fixture.nativeElement.querySelector('app-shell-sidebar') as HTMLElement;

    expect(nav(sidebar, 'settings')?.getAttribute('href')).toBe(
      `/panel/eventos/${EVENT_ID}/configuracion`,
    );
  });

  it('shows "Equipos" as "próximamente" and not navigable while its flag is off', async () => {
    const { harness } = await open(`/panel/eventos/${EVENT_ID}`, { signedIn: true });
    const teams = nav(
      harness.fixture.nativeElement.querySelector('app-shell-sidebar'),
      'teams',
    ) as HTMLElement;

    expect(teams.tagName).toBe('SPAN');
    expect(teams.textContent).toContain('próximamente');
  });

  it('links "Equipos" when its flag is on', async () => {
    const { harness } = await open(`/panel/eventos/${EVENT_ID}`, { signedIn: true, teams: true });
    const teams = nav(
      harness.fixture.nativeElement.querySelector('app-shell-sidebar'),
      'teams',
    ) as HTMLElement;

    expect(teams.getAttribute('href')).toBe(`/panel/eventos/${EVENT_ID}/equipos`);
  });

  it('has a bottom bar Dashboard · Pagos · Participantes · Más', async () => {
    const { harness } = await open(`/panel/eventos/${EVENT_ID}`, { signedIn: true });
    const bar = harness.fixture.nativeElement.querySelector('.bottom-bar') as HTMLElement;
    const tabs = [...bar.querySelectorAll('[data-nav]')].map((el) => el.textContent?.trim());

    expect(tabs).toEqual(['Dashboard', 'Pagos', 'Participantes', 'Más']);
  });

  it('opens "Más" with the remaining items', async () => {
    const { harness } = await open(`/panel/eventos/${EVENT_ID}`, { signedIn: true });

    (nav(harness.fixture.nativeElement, 'more') as HTMLButtonElement).click();
    harness.detectChanges();
    const drawer = overlay().querySelector('app-shell-drawer') as HTMLElement;
    const ids = [...drawer.querySelectorAll('[data-nav]')].map((el) => el.getAttribute('data-nav'));

    expect(ids).toEqual(['my-events', 'settings', 'teams', 'profile']);
  });

  it('shows the event selector with the current event and keeps the section when switching', async () => {
    const { harness } = await open(`/panel/eventos/${EVENT_ID}/pagos`, { signedIn: true });
    const root = harness.fixture.nativeElement as HTMLElement;
    const trigger = root.querySelector('[data-event-selector]') as HTMLButtonElement;

    expect(trigger.textContent).toContain('Feria de Ciencias');
    trigger.click();
    harness.detectChanges();
    const items = [...overlay().querySelectorAll('[role="menuitem"]')] as HTMLElement[];
    expect(items.map((item) => item.textContent?.trim())).toEqual([
      expect.stringContaining('Feria de Ciencias'),
      expect.stringContaining('Congreso Andino'),
      expect.stringContaining('Ver todos mis eventos'),
    ]);

    items[1].click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(PageTitleService).title()).toBe('Revisión de pagos');
    const sidebar = root.querySelector('app-shell-sidebar') as HTMLElement;
    harness.detectChanges();
    expect(nav(sidebar, 'payments')?.getAttribute('href')).toBe('/panel/eventos/other-event/pagos');
  });

  it('signs out from the sidebar', async () => {
    const { harness, account } = await open('/panel/eventos', { signedIn: true });

    (
      harness.fixture.nativeElement.querySelector(
        'app-shell-sidebar [data-sign-out]',
      ) as HTMLButtonElement
    ).click();
    expect(account.signOut).toHaveBeenCalled();
  });
});

describe('AdminShell', () => {
  it('shows the Super Admin sidebar', async () => {
    const { harness } = await open('/admin/usuarios', { signedIn: true });
    const sidebar = harness.fixture.nativeElement.querySelector('app-shell-sidebar') as HTMLElement;
    const ids = [...sidebar.querySelectorAll('nav [data-nav]')].map((el) =>
      el.getAttribute('data-nav'),
    );

    expect(sidebar.querySelector('[data-role-label]')?.textContent?.trim()).toBe('Super Admin');
    expect(ids).toEqual(['overview', 'events', 'users', 'audit']);
    expect(nav(sidebar, 'users')?.getAttribute('aria-current')).toBe('page');
  });

  it('opens the menu drawer on mobile with the admin links and the profile', async () => {
    const { harness } = await open('/admin/usuarios', { signedIn: true });

    (harness.fixture.nativeElement.querySelector('[data-open-menu]') as HTMLButtonElement).click();
    harness.detectChanges();
    const ids = [...overlay().querySelectorAll('app-shell-drawer [data-nav]')].map((el) =>
      el.getAttribute('data-nav'),
    );

    expect(ids).toEqual(['overview', 'events', 'users', 'audit', 'profile']);
  });
});
