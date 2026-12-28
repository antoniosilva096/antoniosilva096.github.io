import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('portada, experiencia y formación', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('h1')).toContainText('backend');
	await expect(page.locator('#formacion li').first().locator('.period')).toHaveText('Jun. 2025');
	await expect(page.locator('#formacion')).not.toContainText('2016');
	await expect(page.locator('#contacto a[href^="mailto:"]')).toBeVisible();
	await page.evaluate(() => document.fonts.ready);
	for (const [width, height] of [[320, 680], [390, 844], [683, 384], [768, 1024], [1366, 768], [1440, 900]]) {
		await page.setViewportSize({ width, height });
		expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(width);
		if (height >= 680) await expect(page.locator('.actions .primary')).toBeInViewport({ ratio: 1 });
	}
	await page.locator('.actions .primary').click();
	await expect(page.locator('nav [aria-current]')).toHaveAttribute('href', '/#trayectoria');
	for (const anchor of ['open-source', 'contacto']) {
		const link = page.locator(`nav a[href="/#${anchor}"]`);
		await link.click();
		await expect(link).toHaveAttribute('aria-current', 'location');
		await expect(page.locator(`#${anchor} h2`)).toBeInViewport();
	}
});

test('accesibilidad en móvil y escritorio', async ({ page }) => {
	for (const path of ['/', '/blog/']) {
		await page.goto(path);
		await page.evaluate(() => document.fonts.ready);
		for (const width of [390, 1366]) {
			await page.setViewportSize({ width, height: 844 });
			await page.locator('details').evaluateAll((nodes, open) => {
				for (const node of nodes) node.toggleAttribute('open', open);
			}, width === 1366);
			const { violations } = await new AxeBuilder({ page }).analyze();
			expect.soft(violations.map(({ id, nodes }) => [id, nodes.map(n => n.target)])).toEqual([]);
		}
	}
});

test('metadatos y tarjeta al compartir', async ({ page, request }) => {
	await page.goto('/');
	const site = 'https://soyantoniosilva.com/';
	await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', site);
	await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', site);
	const image = await page.locator('meta[property="og:image"]').getAttribute('content');
	expect(image).toBe(site + 'antonio-silva.jpg');
	await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', image!);
	const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
	expect(data).toMatchObject({ '@type': 'Person', name: 'Antonio Silva', url: site });
	const size = await page.evaluate(async () => {
		const img = new Image();
		img.src = '/antonio-silva.jpg';
		await img.decode();
		return [img.naturalWidth, img.naturalHeight];
	});
	expect(size).toEqual([1200, 630]);
	expect(await (await request.get('/robots.txt')).text()).toContain(site + 'sitemap-index.xml');
	expect((await request.get('/sitemap-index.xml')).ok()).toBe(true);
});

test('acceso por teclado sin JavaScript', async ({ browser, baseURL }) => {
	const page = await browser.newPage({ baseURL, javaScriptEnabled: false, reducedMotion: 'reduce' });
	await page.goto('/');
	await page.keyboard.press('Tab');
	await expect(page.locator('.skip')).toBeFocused();
	await page.keyboard.press('Enter');
	await expect(page).toHaveURL(/#contenido$/);
	await expect(page.locator('.copy')).toBeHidden();
	await page.locator('#open-source summary').focus();
	await page.keyboard.press('Enter');
	await expect(page.locator('#open-source details p').first()).toBeVisible();
	await page.close();
});
