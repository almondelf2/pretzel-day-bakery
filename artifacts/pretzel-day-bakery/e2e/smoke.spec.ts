import { test, expect, type Page } from '@playwright/test';

// Keep tests hermetic: map tiles come from openstreetmap.org.
test.beforeEach(async ({ page }) => {
  await page.route(/tile\.openstreetmap\.org/, (route) => route.abort());
  // Third-party badge image: stub it so runs don't depend on replit.com.
  await page.route(/replit\.com\/badge/, (route) =>
    route.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="147" height="36"/>' }),
  );
});

async function noPageErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  return errors;
}

const routes: Array<[string, RegExp]> = [
  ['', /Bake My Day/],
  ['menu', /Our Menu/],
  ['menu/56', /Cinnamon Sugar Pretzel/],
  ['menu?category=7', /Our Menu/],
  ['about', /Our Story/],
  ['find-us', /Find Us/],
  ['order', /Schedule Your Order/],
  ['this-page-does-not-exist', /Page not found/],
];

for (const [path, heading] of routes) {
  test(`direct load of /${path} renders and is structurally accessible`, async ({ page }) => {
    const errors = await noPageErrors(page);
    await page.goto(path);
    await expect(page.locator('h1')).toHaveText(heading);
    const audit = await page.evaluate(() => ({
      nested: document.querySelectorAll('a button, a a, button button, button a').length,
      unnamed: [...document.querySelectorAll('button')].filter(
        (b) => !(b.textContent?.trim() || b.getAttribute('aria-label')),
      ).length,
      broken: [...document.images]
        .filter((i) => i.complete && i.naturalWidth === 0 && !i.src.includes('openstreetmap'))
        .map((i) => i.src),
    }));
    expect(audit).toEqual({ nested: 0, unnamed: 0, broken: [] });
    expect(errors).toEqual([]);
  });
}

test('cart: adding from the menu stays on the page and survives a reload', async ({ page }) => {
  await page.goto('menu');
  await page.getByTestId('button-add-to-order-56').click();
  await page.getByTestId('button-increase-56').click();
  await expect(page).toHaveURL(/\/menu$/);
  await page.reload();
  await expect(page.getByTestId('text-qty-56')).toHaveText('2');
  await page.goto('order');
  await expect(page.getByTestId('text-total')).toHaveText('$11.00');
});

test('language switch: French and Arabic translate UI, menu and prices', async ({ page }) => {
  await page.goto('menu/80');
  await page.getByTestId('button-lang-fr').click();
  await expect(page.locator('h1')).toHaveText('Jalapeño & cheddar');
  await expect(page.getByTestId('text-item-price')).toHaveText(/6,00\s\$US/);

  await page.getByTestId('button-lang-ar').click();
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('h1')).toHaveText('هالبينو وشيدر');

  await page.goto('menu');
  await expect(page.getByText('يعرض 47 صنفًا')).toBeVisible();
});

test('find us: a branch can be selected from the keyboard', async ({ page }) => {
  await page.goto('find-us');
  const select = page.getByTestId('branch-card-steamtown-mall').locator('button[aria-pressed]');
  await select.focus();
  await page.keyboard.press('Enter');
  await expect(select).toHaveAttribute('aria-pressed', 'true');
});

test('mobile menu toggle exposes its state', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('');
  const toggle = page.getByTestId('button-mobile-menu');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toHaveAccessibleName('Open menu');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#mobile-nav')).toBeVisible();
});

test('first Tab stop is the skip link', async ({ page }) => {
  await page.goto('');
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).toHaveText('Skip to main content');
});

test('deep links get the GitHub Pages-style 404 fallback document', async ({ request }) => {
  const res = await request.get('menu/56');
  expect(res.status()).toBe(404);
  expect(await res.text()).toContain('<div id="root"></div>');
});

test('footer shows the Built with Replit badge with a translated name', async ({ page }) => {
  await page.goto('');
  const badge = page.getByTestId('link-built-with-replit');
  await expect(badge).toHaveAttribute('href', 'https://replit.com');
  await expect(badge.locator('img')).toHaveAttribute('alt', 'Built with Replit');
  await page.getByTestId('button-lang-fr').click();
  await expect(badge.locator('img')).toHaveAttribute('alt', 'Créé avec Replit');
});

test('footer credits the author and links the MIT license', async ({ page }) => {
  await page.goto('');
  const credit = page.getByTestId('text-footer-credit');
  await expect(credit).toHaveText('Built by almondelf2 · Open source under the MIT License');
  await expect(credit.getByRole('link', { name: 'almondelf2' })).toHaveAttribute('href', 'https://github.com/almondelf2');
  await expect(credit.getByRole('link', { name: 'MIT License' })).toHaveAttribute(
    'href',
    'https://github.com/almondelf2/pretzel-day-bakery/blob/prod/LICENSE',
  );
  await expect(page.locator('footer')).not.toContainText('All rights reserved');
  await page.getByTestId('button-lang-fr').click();
  await expect(credit).toHaveText('Créé par almondelf2 · Open source sous licence MIT');
  await page.getByTestId('button-lang-ar').click();
  await expect(credit.getByRole('link', { name: 'ترخيص MIT' })).toBeVisible();
});
