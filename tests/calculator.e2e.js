// Importiert Playwright für unsere E2E-Tests

import { expect, test } from '@playwright/test';
 
// Testet, ob der Calculator richtig addiert

test('calculator adds two numbers', async ({ page }) => {
 
	// Öffnet die Startseite

	await page.goto('/');
 
	// Gibt 2 in das erste Eingabefeld ein

	await page.getByRole('spinbutton').nth(0).fill('2');
 
	// Gibt 3 in das zweite Eingabefeld ein

	await page.getByRole('spinbutton').nth(1).fill('3');
 
	// Klickt auf den Button

	await page.getByRole('button').click();
 
	// Prüft, ob das Ergebnis 5 sichtbar ist

	await expect(page.getByText('5')).toBeVisible();

});
 
// Testet, ob kein falsches Ergebnis angezeigt wird

test('calculator does not give wrong result', async ({ page }) => {
 
	// Öffnet die Startseite

	await page.goto('/');
 
	// Gibt zwei Zahlen ein

	await page.getByRole('spinbutton').nth(0).fill('2');

	await page.getByRole('spinbutton').nth(1).fill('3');
 
	// Klickt auf den Button

	await page.getByRole('button').click();
 
	// Prüft, ob das falsche Ergebnis 6 nicht sichtbar ist

	await expect(page.getByText('6')).not.toBeVisible();

});
 