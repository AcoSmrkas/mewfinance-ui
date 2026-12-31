import { describe, expect, it } from 'vitest';
import { tierRows } from './tierBenefits';

// As api.mewfinance.com/fees?tiers=all gives them; the ERG amounts aren't shown here.
const TIER_1 = {
	mint: { usd: 0.9 },
	burn: { usd: 0.27 },
	airdrop: { usd: 0.9, perAddressUsd: 0.009 },
	merge: { usd: 0.09 },
	list: { usd: 0.09 },
	cancel: { usd: 0 },
	sale: { percent: 2.8, minUsd: 0.09 },
	bankSwap: { percent: 0.09, minUsd: 0.27 },
	dexSwap: { percent: 0.45, minUsd: 0.27 },
	campaign: { usd: 13.5 },
	withdrawDelegation: { usd: 0.27 }
};
const TIER_6 = {
	mint: { usd: 0 },
	burn: { usd: 0 },
	airdrop: { usd: 0, perAddressUsd: 0 },
	merge: { usd: 0 },
	list: { usd: 0 },
	cancel: { usd: 0 },
	sale: { percent: 2, minUsd: 0 },
	bankSwap: { percent: 0, minUsd: 0 },
	dexSwap: { percent: 0, minUsd: 0 },
	campaign: { usd: 0 },
	withdrawDelegation: { usd: 0 }
};

describe('what a tier pays and gets', () => {
	it('lists every fee it lowers, in dollars', () => {
		expect(tierRows(1, TIER_1)).toEqual([
			['DEX swap', '0.45%, at least $0.27'],
			['Bank swap', '0.09%, at least $0.27'],
			['Mart and Merch sale', '2.8%, at least $0.09'],
			['Mart and Merch listing', '$0.09'],
			['New campaign or launch', '$13.50'],
			['Mint a token', '$0.90'],
			['Burn tokens', '$0.27'],
			['Airdrop', '$0.90 + $0.009 per address'],
			['Consolidate boxes', '$0.09'],
			['Withdraw a delegation', '$0.27'],
			['Share of dApp revenue', 'From Tier 4'],
			['Share of DEX revenue', 'From Tier 6']
		]);
	});

	it('pays nothing at tier 6, except for the 2% the sale contracts take', () => {
		const fees = tierRows(6, TIER_6).slice(0, 10);
		expect(fees.filter(([, value]) => value !== 'Free')).toEqual([['Mart and Merch sale', '2%']]);
	});

	it('shares in the revenue from tier 4, and in the DEX at tier 6', () => {
		const shares = (tier: number) =>
			tierRows(tier, TIER_1)
				.slice(10)
				.map(([, value]) => value);
		expect(shares(3)).toEqual(['From Tier 4', 'From Tier 6']);
		expect(shares(4)).toEqual(['Every quarter', 'From Tier 6']);
		expect(shares(5)).toEqual(['Every quarter', 'From Tier 6']);
		expect(shares(6)).toEqual(['Every quarter', 'Every quarter']);
	});

	it('keeps its rows while the fees load', () => {
		const rows = tierRows(1);
		expect(rows.map(([name]) => name)).toEqual(tierRows(1, TIER_1).map(([name]) => name));
		expect(new Set(rows.slice(0, 10).map(([, value]) => value))).toEqual(new Set(['…']));
	});
});
