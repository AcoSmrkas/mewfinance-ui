import { render } from 'svelte/server';
import { describe, expect, it, vi } from 'vitest';
import Navbar from './Navbar.svelte';

vi.mock('$app/stores', async () => {
	const { readable } = await import('svelte/store');
	return { page: readable({ route: { id: '/kitties' } }) };
});
// Needs a browser, and the menu doesn't depend on it.
vi.mock('./WalletButton.svelte', () => ({ default: () => {} }));

const html = render(Navbar).body;
const between = (start: string, end: string) =>
	html.slice(html.indexOf(start), html.indexOf(end, html.indexOf(start)));
const topBarList = between('<ul', '</ul>');
const menu = between('<nav', '</nav>');

const linkTags = (part: string) => part.match(/<a [^>]*>/g) ?? [];
const hrefs = (tags: string[]) => tags.map((tag) => tag.match(/href="([^"]*)"/)?.[1]);

describe('phone navigation', () => {
	it('lists every page of the top bar in the menu', () => {
		expect(hrefs(linkTags(topBarList))).toContain('/tokenomics');
		expect(hrefs(linkTags(menu))).toEqual(hrefs(linkTags(topBarList)));
	});

	it('has a button in the top bar that opens the menu', () => {
		const buttons = between('id="navbar"', 'class="nav-overlay').match(/<button[^>]*>/g) ?? [];
		expect(buttons.filter((tag) => tag.includes('aria-label="Open menu"'))).toHaveLength(1);
	});

	it('marks the page you are on', () => {
		expect(hrefs(linkTags(menu).filter((tag) => /\bcurrent\b/.test(tag)))).toEqual(['/kitties']);
	});
});
