// Importiert die Funktionen für unsere Tests
import { describe, it, expect } from 'vitest';
 
// Importiert die Funktion, die wir testen möchten
import { add } from './calc.js';
 
// Hier werden die Tests für die Funktion add gesammelt
describe('add', () => {
 
	// Testet, ob zwei Zahlen richtig addiert werden
	it('adds two numbers', () => {
		expect(add(2, 3)).toBe(5);
	});
 
	// Testet, ob die Funktion kein falsches Ergebnis liefert
	it('wrong result', () => {
		expect(add(2, 3)).not.toBe(6);
	});
 
});