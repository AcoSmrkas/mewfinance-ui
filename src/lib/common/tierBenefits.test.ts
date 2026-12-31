import { describe, expect, it } from 'vitest';
import { tierFees, tierRewards } from './tierBenefits';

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

describe('what a tier pays', () => {
	it('lists every fee a tier lowers, in dollars', () => {
		expect(tierFees(TIER_1)).toEqual([
			['DEX swap', '0.45%, at least $0.27'],
			['Bank swap', '0.09%, at least $0.27'],
			['Mart and Merch sale', '2.8%, at least $0.09'],
			['Mart and Merch listing', '$0.09'],
			['New campaign or launch', '$13.50'],
			['Mint a token', '$0.90'],
			['Burn tokens', '$0.27'],
			['Airdrop', '$0.90 + $0.009 per address'],
			['Consolidate boxes', '$0.09'],
			['Withdraw a delegation', '$0.27']
		]);
	});

	it('is nothing at tier 6, except for the 2% the sale contracts take', () => {
		const fees = tierFees(TIER_6);
		expect(fees.filter(([, value]) => value !== 'Free')).toEqual([['Mart and Merch sale', '2%']]);
		expect(fees).toHaveLength(10);
	});
});

describe('the quarterly rewards', () => {
	it('start at tier 4, and tier 6 also shares in the DEX', () => {
		expect([0, 1, 2, 3].map(tierRewards)).toEqual([[], [], [], []]);
		expect(tierRewards(4)).toEqual(['Mew Mart and our other dApps']);
		expect(tierRewards(5)).toEqual(['Mew Mart and our other dApps']);
		expect(tierRewards(6)).toEqual(['Mew Mart and our other dApps', 'Mew DEX']);
	});
});
