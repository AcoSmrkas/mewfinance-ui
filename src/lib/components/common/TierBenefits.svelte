<script context="module" lang="ts">
	import axios from 'axios';
	import { API_HOST } from '$lib/common/const.js';
	import type { Fees } from '$lib/common/tierBenefits';

	let list: Promise<Fees[]> | null = null;

	// Every tier's fees, asked for once however many tiers a page shows.
	function feesByTier(): Promise<Fees[]> {
		if (!list) {
			list = axios.get(`${API_HOST}fees?tiers=all`).then((r) => r.data.tiers);
			list.catch(() => (list = null)); // the next page asks again
		}
		return list;
	}
</script>

<script lang="ts">
	import { tierFees, tierRewards } from '$lib/common/tierBenefits';

	export let tier: number;

	const fees = feesByTier();
</script>

{#await fees}
	<p class="mb-0">Loading the fees...</p>
{:then byTier}
	<dl class="mb-0">
		{#each tierFees(byTier[tier]) as [name, amount]}
			<div>
				<dt>{name}</dt>
				<dd class:free={amount === 'Free'}>{amount}</dd>
			</div>
		{/each}
	</dl>
{:catch}
	<p class="mb-0">The fees couldn't be loaded. Please try again.</p>
{/await}

{#each tierRewards(tier) as source}
	<p class="mt-3 mb-0">
		Share of the revenue of <b class="text-primary">{source}</b> every quarter
	</p>
{/each}

<style>
	dl div {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.4rem 0.75rem;
		border-radius: 0.375rem;
	}

	dl div:nth-child(odd) {
		background: rgba(255, 255, 255, 0.03);
	}

	dt {
		font-weight: 400;
	}

	dd {
		margin: 0;
		color: #fff;
		font-weight: 700;
		text-align: right;
	}

	dd.free {
		color: var(--main-color);
	}
</style>
