import { expect, test } from '@playwright/test';

test('calculator adds two numbers', async ({ page }) => {
	await page.goto('/');

	await page.getByRole('spinbutton').nth(0).fill('2');
	await page.getByRole('spinbutton').nth(1).fill('3');

	await page.getByRole('button').click();

	await expect(page.getByText('5')).toBeVisible();
});

test('calculator does not give wrong result', async ({ page }) => {
	await page.goto('/');

	await page.getByRole('spinbutton').nth(0).fill('2');
	await page.getByRole('spinbutton').nth(1).fill('3');

	await page.getByRole('button').click();

	await expect(page.getByText('6')).not.toBeVisible();
});