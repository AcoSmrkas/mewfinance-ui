/** What a Mew tier pays and gets. The amounts come from our server: api.mewfinance.com/fees?tiers=all. */

export type Fees = Record<string, Record<string, number>>;

// Two decimals, or three where a part of a cent needs them: "$0.90", "$0.009".
function dollars(amount: number): string {
	const cents = amount * 100;
	return `$${amount.toFixed(Math.abs(cents - Math.round(cents)) < 1e-6 ? 2 : 3)}`;
}

const flat = ({ usd }: Record<string, number>) => (usd > 0 ? dollars(usd) : 'Free');

const percentage = ({ percent, minUsd }: Record<string, number>) =>
	percent > 0 ? `${percent}%${minUsd > 0 ? `, at least ${dollars(minUsd)}` : ''}` : 'Free';

/** Every fee a tier lowers, as [name, amount]. */
export const tierFees = (fees: Fees): [string, string][] => [
	['DEX swap', percentage(fees.dexSwap)],
	['Bank swap', percentage(fees.bankSwap)],
	['Mart and Merch sale', percentage(fees.sale)],
	['Mart and Merch listing', flat(fees.list)],
	['New campaign or launch', flat(fees.campaign)],
	['Mint a token', flat(fees.mint)],
	['Burn tokens', flat(fees.burn)],
	[
		'Airdrop',
		fees.airdrop.usd > 0
			? `${flat(fees.airdrop)} + ${dollars(fees.airdrop.perAddressUsd)} per address`
			: 'Free'
	],
	['Consolidate boxes', flat(fees.merge)],
	['Withdraw a delegation', flat(fees.withdrawDelegation)]
];

/** Whose revenue the tier gets a share of every quarter. */
export const tierRewards = (tier: number): string[] => [
	...(tier >= 4 ? ['Mew Mart and our other dApps'] : []),
	...(tier >= 6 ? ['Mew DEX'] : [])
];
