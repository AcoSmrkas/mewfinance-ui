import { render } from 'svelte/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mewTier } from '$lib/store/store.ts';
import TierPlans from './TierPlans.svelte';

vi.hoisted(() => vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => {} }));

// The list of fees loads in the browser.
vi.mock('axios', () => ({ default: { get: () => new Promise(() => {}) } }));

const html = () => render(TierPlans).body;
const text = (part: string) =>
	part
		.replace(/<[^>]*>/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
const picked = () => text(html().match(/<button[^>]*aria-pressed="true".*?<\/button>/s)?.[0] ?? '');

describe('the tiers', () => {
	beforeEach(() => mewTier.set(0));

	it('say how much MEOW each one needs', () => {
		expect(text(html())).toContain(
			'No tier 0 MEOW Tier 1 15,000 MEOW Tier 2 50,000 MEOW Tier 3 150,000 MEOW ' +
				'Tier 4 300,000 MEOW Tier 5 500,000 MEOW Tier 6 500,000 MEOW + Mew Kitty'
		);
	});

	it('open at the tier of the wallet', () => {
		expect(picked()).toBe('No tier 0 MEOW');
		mewTier.set(4);
		expect(picked()).toBe('Tier 4 300,000 MEOW');
	});
});
