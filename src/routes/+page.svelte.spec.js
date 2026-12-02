// Importiert die benötigten Test-Funktionen

import { page } from 'vitest/browser';

import { describe, expect, it } from 'vitest';

import { render } from 'vitest-browser-svelte';
 
// Importiert unsere Calculator-Seite

import Calculator from './+page.svelte';
 
// Hier werden die Tests für unsere Calculator-Komponente gesammelt

describe('Calculator.svelte', () => {
 
	// Testet, ob die Webseite richtig addiert

	it('adds two numbers', async () => {
 
		// Zeigt die Calculator-Komponente im Test an

		render(Calculator);
 
		// Sucht alle Eingabefelder für Zahlen

		const inputs = page.getByRole('spinbutton');
 
		// Gibt 2 in das erste Eingabefeld ein

		await inputs.nth(0).fill('2');
 
		// Gibt 3 in das zweite Eingabefeld ein

		await inputs.nth(1).fill('3');
 
		// Klickt auf den Button

		await page.getByRole('button').click();
 
		// Prüft, ob das Ergebnis 5 angezeigt wird

		await expect.element(page.getByText('5')).toBeInTheDocument();

	});
 
	// Testet, ob kein falsches Ergebnis angezeigt wird

	it('does not give wrong result', async () => {
 
		// Zeigt die Calculator-Komponente an

		render(Calculator);
 
		// Sucht die beiden Eingabefelder

		const inputs = page.getByRole('spinbutton');
 
		// Gibt zwei Zahlen ein

		await inputs.nth(0).fill('2');

		await inputs.nth(1).fill('3');
 
		// Klickt auf den Button

		await page.getByRole('button').click();
 
		// Prüft, ob das falsche Ergebnis 6 NICHT angezeigt wird

		await expect.element(page.getByText('6')).not.toBeInTheDocument();

	});
 
});
 