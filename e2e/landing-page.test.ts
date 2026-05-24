import { expect, test } from '@playwright/test';

test.describe('Landing Page - Desktop', () => {
	test.beforeEach(async ({ page }) => {
		// Set desktop viewport
		await page.setViewportSize({ width: 1280, height: 720 });
		await page.goto('/');
	});

	test('should load the home page with correct structure', async ({ page }) => {
		// Check main sections exist
		await expect(page.locator('header')).toBeVisible();
		await expect(page.locator('main')).toBeVisible();
		await expect(page.locator('footer')).toBeVisible();

		// Check hero section using data-testid
		await expect(page.locator('[data-testid="hero-section"]')).toBeVisible();
		await expect(page.locator('[data-testid="hero-heading"]')).toBeVisible();
		await expect(page.locator('[data-testid="hero-description"]')).toBeVisible();
	});

	test('should have hero content in Spanish', async ({ page }) => {
		// Verify Spanish content
		const heading = page.locator('[data-testid="hero-heading"]');
		await expect(heading).toContainText('Comunidad Deportiva Multidisciplinaria');

		const description = page.locator('[data-testid="hero-description"]');
		await expect(description).toContainText('FUGA es una comunidad');

		// Contact actions check
		await expect(page.locator('[data-testid="cta-whatsapp"]')).toBeVisible();
		await expect(page.locator('[data-testid="cta-phone"]')).toBeVisible();
		await expect(page.locator('[data-testid="cta-maps"]')).toBeVisible();
		await expect(page.locator('[data-testid="cta-instagram"]')).toBeVisible();
	});

	test('should redirect to WhatsApp on CTA click', async ({ context, page }) => {
		// Test WhatsApp CTA button using data-testid
		const startButton = page.locator('[data-testid="cta-whatsapp"]');
		await expect(startButton).toBeVisible();

		// Start waiting for popup before clicking
		const popupPromise = context.waitForEvent('page');
		await startButton.click();
		const popup = await popupPromise;

		// Verify the destination URL contains the phone number
		await expect(popup.url()).toContain('525546091930');
	});

	test('should display all content sections', async ({ page }) => {
		// Scroll through page and verify sections using data-testid
		const sections = [
			{ testid: 'services-section', heading: 'Entrenamiento' },
			{ testid: 'about-section', heading: 'Acerca de FUGA' },
			{ testid: 'contact-section', heading: 'Ponte en Contacto' }
		];

		for (const section of sections) {
			const sectionElement = page.locator(`[data-testid="${section.testid}"]`);
			await sectionElement.scrollIntoViewIfNeeded();
			await expect(sectionElement).toBeVisible();
			await expect(sectionElement).toContainText(section.heading);
		}
	});

	test('should have functional footer', async ({ page }) => {
		await page.locator('footer').scrollIntoViewIfNeeded();

		// Check footer content
		await expect(page.locator('footer')).toBeVisible();

		// Footer should have Instagram link
		const instagramLink = page.locator('footer a[href*="instagram"]');
		await expect(instagramLink).toBeVisible();
	});

	test('should show header CTA when scrolling past hero', async ({ page }) => {
		// Initially, header CTA should not be visible
		const headerCta = page.locator('[data-testid="header-cta"]');

		// Scroll past the hero section
		await page.locator('[data-testid="services-section"]').scrollIntoViewIfNeeded();

		// Wait for the header CTA to appear
		await expect(headerCta).toBeVisible({ timeout: 2000 });
	});
});

test.describe('Landing Page - Mobile', () => {
	test.beforeEach(async ({ page }) => {
		// Set mobile viewport
		await page.setViewportSize({ width: 375, height: 667 });
		await page.goto('/');
	});

	test('should have responsive layout on mobile', async ({ page }) => {
		// Check hero section layout using data-testid
		await expect(page.locator('[data-testid="hero-section"]')).toBeVisible();

		// Hero heading and description should be visible
		await expect(page.locator('[data-testid="hero-heading"]')).toBeVisible();
		await expect(page.locator('[data-testid="hero-description"]')).toBeVisible();

		// Contact buttons should be visible
		await expect(page.locator('[data-testid="cta-whatsapp"]')).toBeVisible();
		await expect(page.locator('[data-testid="cta-phone"]')).toBeVisible();
	});

	test('should maintain content readability on mobile', async ({ page }) => {
		// Check text is visible
		await expect(page.locator('[data-testid="hero-heading"]')).toBeVisible();
		await expect(page.locator('[data-testid="hero-description"]')).toBeVisible();

		// Verify no horizontal scrolling issues
		const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
		const viewportWidth = await page.evaluate(() => window.innerWidth);
		expect(bodyWidth).toBeLessThanOrEqual(viewportWidth);
	});

	test('should display services section correctly on mobile', async ({ page }) => {
		const servicesSection = page.locator('[data-testid="services-section"]');
		await servicesSection.scrollIntoViewIfNeeded();
		await expect(servicesSection).toBeVisible();

		// Should have service cards
		await expect(servicesSection).toContainText('Entrenamiento Presencial');
		await expect(servicesSection).toContainText('Entrenamiento Virtual');
	});

	test('should redirect to WhatsApp on CTA click on mobile', async ({ context, page }) => {
		const ctaButton = page.locator('[data-testid="cta-whatsapp"]');
		const popupPromise = context.waitForEvent('page');
		await ctaButton.click();
		const popup = await popupPromise;
		await expect(popup.url()).toContain('525546091930');
	});
});

test.describe('Landing Page - Cross-browser Responsive', () => {
	const viewports = [
		{ name: 'mobile', width: 375, height: 667 },
		{ name: 'tablet', width: 768, height: 1024 },
		{ name: 'desktop', width: 1280, height: 720 },
		{ name: 'large', width: 1920, height: 1080 }
	];

	for (const viewport of viewports) {
		test(`should render correctly on ${viewport.name} viewport`, async ({ page }) => {
			await page.setViewportSize({ width: viewport.width, height: viewport.height });
			await page.goto('/');

			// Basic page structure should always be visible
			await expect(page.locator('header')).toBeVisible();
			await expect(page.locator('main')).toBeVisible();
			await expect(page.locator('footer')).toBeVisible();

			// Hero section should always be accessible
			await expect(page.locator('[data-testid="hero-section"]')).toBeVisible();

			// Logo/brand should always be visible in header
			await expect(page.locator('header h1')).toContainText('FUGA');

			// No horizontal overflow
			const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
			const viewportWidth = await page.evaluate(() => window.innerWidth);
			expect(bodyWidth).toBeLessThanOrEqual(viewportWidth);
		});
	}
});


