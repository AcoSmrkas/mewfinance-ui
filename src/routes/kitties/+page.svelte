<script type="ts">
	import { fetchAssetInfos } from '$lib/api-explorer/explorer.ts';
    import { onMount } from "svelte";
	import { API_HOST } from '$lib/common/const.js';
	import Loading from "$lib/components/common/Loading.svelte";
	import TierBenefits from "$lib/components/common/TierBenefits.svelte";
	import axios from 'axios';

    let isLoading = true;
	let kittyInfos = [];
	let kittyData = [];

  	onMount(async () => {
		kittyData = (await axios.get(`${API_HOST}mew/getMewNftStatus`)).data.items;
		kittyInfos = await fetchAssetInfos(kittyData.map((kitty) => kitty.tokenid));

  		kittyInfos.sort((a, b) => {
		  const numA = parseInt(a.name.match(/\d+/)[0]);
		  const numB = parseInt(b.name.match(/\d+/)[0]);
		  
		  return numA - numB;
		});

  		isLoading = false;
  	});

	function isSold(tokenId) {
		return kittyData.some(item => item.tokenid == tokenId && item.sold);
	}

</script>

<div class="container top-margin text-white mb-3">
    <br>
	<img class="pt-2 mb-4" src="mewbanner.jpg">	
	<p>The <span class="text-primary font-bold">Mew Kitties</span> are a collection of unique utility NFTs living on the Ergo blockchain.</p>
	<br>
	<h2 class="mb-2 font-bold text-2xl text-primary"><span class="text-primary font-bold">MEOW Tier 6</span> Benefits</h2>

	<p>More than just an undeniably rare piece of art, the ​​<span class="text-primary font-bold">Mew Kitty NFT</span> serves as the gateway to unlocking the most exclusive <span class="text-primary font-bold">MEOW Tier 6</span>.</p>

	<p><span class="text-primary font-bold">MEOW</span> holders who lockup 500,000 <span class="text-primary font-bold">MEOW</span> and hold a <span class="text-primary font-bold">Mew Kitty NFT</span> can become <span class="text-primary font-bold">MEOW Tier 6</span> members, giving them access to a wide range of enhanced DeFi benefits:</p>
	<br>

	<div class="max-w-[600px]"><TierBenefits tier={6} /></div>

	<br>
	<h2 class="mb-2 font-bold text-2xl text-primary">Founders Edition</h2>

	<p>The Founders Edition is the first-ever release of 50 exclusive <span class="text-primary font-bold">Mew Kitty NFTs</span>.</p>

	<br>
	{#if isLoading}
		<div class="loading-holder">
			<Loading />
		</div>
	{:else}
		<div class="kitties-container">
			{#if !isLoading}
				{#each kittyInfos as kitty, i}
					<div class="kitty-holder relative">
						<a href="https://ergexplorer.com/token/{kitty.id}">
							<img class="rounded-xl" class:kitty-sold={isSold(kitty.id)} src="{kitty.cachedurl}" alt="Kitty #{kitty.id}">
						</a>
						<div class="absolute text-center bottom-0 right-0 w-[25%] h-[15%] kitty-number" style="background: #000000AA; border-radius: 10px 0 10px 0">
							<p class="text-primary font-bold relative top-[50%]" style="transform: translateY(-50%)">#{i + 1}</p>
						</div>
					</div>
				{/each}
			{/if}
		</div>
	{/if}
</div>

<style type="text/css">
	ul {
  		list-style: square;
  		list-style-position: inside;
  	}

  	:global(ul li::marker) {
    	color: var(--main-color);
  	}	

	.kitties-container {
		display: grid;
		grid-template-columns: repeat(1, 1fr);
		gap: 20px;
		justify-content: space-between;
		margin-bottom: 34px;
	}

	.kitty-holder:hover {
		scale: 1.05;
	}

	.kitty-holder {
		scale: 1.0;
		transition: 0.2s all;
		cursor: pointer;
	}

	.kitty-holder:hover .kitty-number {
		bottom: 2px !important;
		right: 2px !important;
	}

	.kitty-sold {
		box-shadow: 0 0 10px 2px var(--info-color);
	}

	 @media (min-width: 400px) {
    .kitties-container {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (min-width: 600px) {
    .kitties-container {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (min-width: 750px) {
    .kitties-container {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  @media (min-width: 992px) {
    .kitties-container {
      grid-template-columns: repeat(4, 1fr);
    }
  }

  @media (min-width: 1200px) {
    .kitties-container {
      grid-template-columns: repeat(5, 1fr);
    }
  }
</style>