<script>
	import 'mew-shared-ui/styles.css';
	import '../app.css';
	import { onMount } from 'svelte';
	import { beforeNavigate } from '$app/navigation';
	import { reconnectErgoWallet } from '$lib/common/wallet';
	import { getPrices } from '$lib/utils/prices.js';
	
	import Navbar from '$lib/components/nav/Navbar.svelte';
	import Footer from '$lib/components/nav/Footer.svelte';
	import Loading from '$lib/components/common/Loading.svelte';
	import StakeActivity from '$lib/StakeActivity.svelte';
	import { startStakeActivitySync } from '$lib/stores/stakeActivity';

	let ready = false;

	// Only some pages set a title, and it would stay on after leaving them.
	beforeNavigate(({ from, to }) => {
		if (to?.route.id && to.route.id !== from?.route.id) {
			document.title = 'Mew Finance';
		}
	});

	onMount(async () => {
		await getPrices(null);
		await reconnectErgoWallet();
		startStakeActivitySync();

		ready = true;
	});
</script>

<Navbar />
<StakeActivity />
{#if ready}
	<slot />
{:else}
	<div class="container loading-holder">
		<Loading />
	</div>
{/if}
<Footer />