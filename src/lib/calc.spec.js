import { describe, it, expect } from 'vitest';
import { add } from './calc.js';

describe('add', () => {
	it('adds two numbers', () => {
		expect(add(2, 3)).toBe(5);
	});

	it('wrong result', () => {
		expect(add(2, 3)).not.toBe(6);
	});
});