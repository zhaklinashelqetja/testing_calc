import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Calculator from './+page.svelte';

describe('Calculator.svelte', () => {
	it('adds two numbers', async () => {
		render(Calculator);

		const inputs = page.getByRole('spinbutton');

		await inputs.nth(0).fill('2');
		await inputs.nth(1).fill('3');

		await page.getByRole('button').click();

		await expect.element(page.getByText('5')).toBeInTheDocument();
	});

	it('does not give wrong result', async () => {
		render(Calculator);

		const inputs = page.getByRole('spinbutton');

		await inputs.nth(0).fill('2');
		await inputs.nth(1).fill('3');

		await page.getByRole('button').click();

		await expect.element(page.getByText('6')).not.toBeInTheDocument();
	});
});