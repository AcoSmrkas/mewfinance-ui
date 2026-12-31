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

const airdrop = (fee: Record<string, number>) =>
	fee.usd > 0 ? `${flat(fee)} + ${dollars(fee.perAddressUsd)} per address` : 'Free';

/** What a tier pays and gets, as [name, value]. The amounts are "…" until the fees are here. */
export function tierRows(tier: number, fees?: Fees): [string, string][] {
	const show = (text: (fees: Fees) => string) => (fees ? text(fees) : '…');
	const share = (from: number) => (tier >= from ? 'Every quarter' : `From Tier ${from}`);
	return [
		['DEX swap', show((f) => percentage(f.dexSwap))],
		['Bank swap', show((f) => percentage(f.bankSwap))],
		['Mart and Merch sale', show((f) => percentage(f.sale))],
		['Mart and Merch listing', show((f) => flat(f.list))],
		['New campaign or launch', show((f) => flat(f.campaign))],
		['Mint a token', show((f) => flat(f.mint))],
		['Burn tokens', show((f) => flat(f.burn))],
		['Airdrop', show((f) => airdrop(f.airdrop))],
		['Consolidate boxes', show((f) => flat(f.merge))],
		['Withdraw a delegation', show((f) => flat(f.withdrawDelegation))],
		['Share of dApp revenue', share(4)],
		['Share of DEX revenue', share(6)]
	];
}
