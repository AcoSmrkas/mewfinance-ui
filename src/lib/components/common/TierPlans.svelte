<script lang="ts">
	import axios from 'axios';
	import { onMount } from 'svelte';
	import { API_HOST } from '$lib/common/const.js';
	import { tierRows, type Fees } from '$lib/common/tierBenefits';
	import { mewTier } from '$lib/store/store.ts';

	// MEOW to lock for each tier. Tier 6 also needs a Mew Kitty NFT.
	const LOCK = [0, 15000, 50000, 150000, 300000, 500000, 500000];

	let byTier: Fees[] = [];
	let failed = false;
	let picked: number | null = null;

	// The wallet's own tier, until another one is picked.
	$: tier = picked ?? $mewTier;

	onMount(async () => {
		try {
			byTier = (await axios.get(`${API_HOST}fees?tiers=all`)).data.tiers;
		} catch {
			failed = true;
		}
	});
</script>

<div class="tiers mb-4">
	{#each LOCK as meow, n}
		<button type="button" aria-pressed={n === tier} on:click={() => (picked = n)}>
			<b>{n ? `Tier ${n}` : 'No tier'}</b>
			<span>{meow.toLocaleString('en-US')} MEOW</span>
			{#if n === 6}<span>+ Mew Kitty</span>{/if}
		</button>
	{/each}
</div>

{#if failed}
	<p class="mb-0">The fees couldn't be loaded. Please try again.</p>
{:else}
	<dl class="mb-0">
		{#each tierRows(tier, byTier[tier]) as [name, value]}
			<div>
				<dt>{name}</dt>
				<dd
					class:good={value === 'Free' || value === 'Every quarter'}
					class:later={value.startsWith('From')}
				>
					{value}
				</dd>
			</div>
		{/each}
	</dl>
{/if}

<style>
	.tiers {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.5rem;
	}

	button {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 0.6rem 0.25rem;
		border-radius: 0.5rem;
		background: var(--footer);
		color: #d3d0e7;
		font-size: 0.75rem;
	}

	button b {
		font-size: 1rem;
	}

	button:last-child {
		grid-column: 1 / -1;
	}

	button[aria-pressed='true'] {
		background: var(--main-color);
		color: var(--background);
	}

	dl {
		display: grid;
		column-gap: 1.5rem;
	}

	dl div {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.5rem 0.75rem;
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

	dd.good {
		color: var(--main-color);
	}

	dd.later {
		color: rgba(255, 255, 255, 0.5);
		font-weight: 400;
	}

	@media (min-width: 992px) {
		.tiers {
			grid-template-columns: repeat(7, 1fr);
		}

		button {
			font-size: 0.8125rem;
		}

		button:last-child {
			grid-column: auto;
		}

		dl {
			grid-template-columns: 1fr 1fr;
		}

		/* Two fees on a line: every other line is filled */
		dl div:nth-child(odd) {
			background: none;
		}

		dl div:nth-child(4n + 1),
		dl div:nth-child(4n + 2) {
			background: rgba(255, 255, 255, 0.03);
		}
	}
</style>
