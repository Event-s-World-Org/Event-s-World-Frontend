import { Page, expect, test } from '@playwright/test';

const EVENT_ID = '3f2b1c9e-0000-4000-8000-000000000001';

/** One page per layout: public, participant, auth, organizer (with and without event), admin. */
const PAGES = [
  { url: '/', heading: 'Explorar eventos' },
  { url: '/mi-inscripcion/abc', heading: 'Mi inscripción' },
  { url: '/login', heading: 'Ingresar' },
  { url: '/panel/eventos', heading: 'Mis eventos' },
  { url: `/panel/eventos/${EVENT_ID}`, heading: 'Dashboard' },
  { url: '/admin', heading: 'Panel de plataforma' },
];

async function openPage(page: Page, url: string) {
  await page.goto(url);
  // The layouts' buttons work once the app is hydrated.
  await page.waitForLoadState('networkidle');
}

const horizontalOverflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

test.describe('layouts', () => {
  for (const { url } of PAGES) {
    test(`${url} does not scroll horizontally from 375 to 1280 px`, async ({ page }) => {
      for (const width of [375, 768, 1024, 1280]) {
        await page.setViewportSize({ width, height: 800 });
        await openPage(page, url);
        expect(await horizontalOverflow(page), `width ${width}`).toBeLessThanOrEqual(0);
      }
    });

    test(`${url} lets keyboard users skip to the main content`, async ({ page }) => {
      await openPage(page, url);

      await page.keyboard.press('Tab');
      const skip = page.getByRole('link', { name: 'Saltar al contenido' });
      await expect(skip).toBeFocused();
      await expect(skip).toBeVisible();
      await page.keyboard.press('Enter');

      await expect(page.locator('main#main-content')).toBeFocused();
    });

    test(`${url} switches the theme with ☾`, async ({ page }) => {
      await openPage(page, url);
      const html = page.locator('html');
      const wasDark = ((await html.getAttribute('class')) ?? '').split(' ').includes('dark');

      await page.locator('[data-theme-toggle]').first().click();

      if (wasDark) {
        await expect(html).not.toHaveClass(/(^|\s)dark(\s|$)/);
      } else {
        await expect(html).toHaveClass(/(^|\s)dark(\s|$)/);
      }
    });
  }

  test('the public ☰ menu traps focus, closes with Escape and returns focus to ☰', async ({
    page,
  }, info) => {
    test.skip(info.project.name !== 'mobile', 'The ☰ button is only shown on small screens.');
    await openPage(page, '/');
    const open = page.getByRole('button', { name: 'Abrir menú' });

    await open.click();
    const drawer = page.getByRole('dialog', { name: 'Reunearme' });
    await expect(drawer).toBeVisible();
    await expect(drawer.getByRole('link', { name: 'Explorar eventos' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await expect(drawer.getByRole('link', { name: 'Ingresar' })).toBeVisible();

    for (let i = 0; i < 12; i++) {
      await page.keyboard.press('Tab');
      expect(await drawer.evaluate((el) => el.contains(document.activeElement))).toBe(true);
    }

    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();
    await expect(open).toBeFocused();
  });

  test('the organizer shell disables event items until an event is chosen', async ({
    page,
  }, info) => {
    await openPage(page, '/panel/eventos');
    const scope =
      info.project.name === 'mobile'
        ? page.locator('.bottom-bar')
        : page.locator('app-shell-sidebar');

    await expect(scope.locator('[data-nav="dashboard"]')).toHaveAttribute('aria-disabled', 'true');

    await openPage(page, `/panel/eventos/${EVENT_ID}`);
    await expect(scope.locator('[data-nav="dashboard"]')).toHaveAttribute(
      'href',
      `/panel/eventos/${EVENT_ID}`,
    );
    await expect(page.getByText('Evento', { exact: true })).toBeVisible();
  });

  test('"Equipos" is shown as coming soon and is not a link', async ({ page }, info) => {
    await openPage(page, `/panel/eventos/${EVENT_ID}`);
    if (info.project.name === 'mobile') {
      await page.getByRole('button', { name: 'Más' }).click();
    }
    const teams = page.locator('[data-nav="teams"]:visible');

    await expect(teams).toContainText('próximamente');
    await expect(teams).not.toHaveAttribute('href');
  });
});
