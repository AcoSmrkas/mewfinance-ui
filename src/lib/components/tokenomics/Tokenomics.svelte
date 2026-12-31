<script>
	import { onMount } from 'svelte';
	import { BUY_TOKEN_URL } from '$lib/common/const.js';
	import TierBenefits from '$lib/components/common/TierBenefits.svelte';
  
	const segments = [
	  { name: 'Sales Reserve', percentage: 35, color: '#00FFFF' },
	  { name: 'Liquidity Reserve', percentage: 15, color: '#FFD700' },
	  { name: 'Team + Marketing', percentage: 20, color: '#FF69B4' },
	  { name: 'Reserve (Locked)', percentage: 30, color: '#9370DB' },
	];

	const faqs = [
	  {
		question: 'What is the sales reserve?',
		answer: `The sales reserve refers to the total allocation of <span class="font-bold text-primary">MEOW</span> tokens set aside for various sales events throughout the platform's lifecycle.`
	  },
	  {
		question: 'What is the liquidity reserve?',
		answer: `The liquidity reserve refers to the total allocation of <span class="font-bold text-primary">MEOW</span> tokens set aside for DEX liquidity throughout the platform's lifecycle.`
	  },
	  {
		question: 'What is the team + marketing reserve?',
		answer: 'The team + marketing reserve refers to the total allocation of <span class="font-bold text-primary">MEOW</span> tokens set aside for the development and marketing of the platform.'
	  },
	  {
		question: 'What is the reserve (locked)?',
		answer: 'The reserve (locked) refers to the total allocation of <span class="font-bold text-primary">MEOW</span> tokens set aside for future uses, such as rewards and incentives.'
	  },
	  {
		question: 'How do I obtain MEOW tokens?',
		answer: `You can buy <span class="font-bold text-primary">MEOW</span> on <a class="text-primary font-bold" href="${BUY_TOKEN_URL}" target="_new">Mew DEX</a>.`
	  },
	  {
		question: 'What does a MEOW Tier give me?',
		answer: `Each tier takes 10% off the fees listed above, and <span class="font-bold text-primary">MEOW Tier 6</span> pays none of them. Sales on Mart and Merch go from 3% down to 2%. From <span class="font-bold text-primary">MEOW Tier 4</span> you also get a share of the revenue every quarter.`
	  },
	  {
		question: 'How do I get a Mew Kitty NFT?',
		answer: `Reach <span class="font-bold text-primary">MEOW Tier 5</span>, then claim one on the <a class="text-primary font-bold" href="claim">Claim Kitty</a> page.`
	  },
	  {
		question: 'How do I qualify for quarterly revenue share?',
		answer: `Hold <span class="font-bold text-primary">MEOW Tier 4 or higher</span> for the whole quarter. For <span class="font-bold text-primary">MEOW Tier 6</span>, your <span class="font-bold text-primary">Mew Kitty NFT</span> also has to stay in your wallet for the whole quarter.<br>MEOW you unlock during a quarter doesn't count for it.<br><br><span class="font-bold text-info">Quarter Dates:</span>
<ol> <li>January 1st - March 31st</li> <li>April 1st - June 30th</li> <li>July 1st - September 30th</li> <li>October 1st - December 31st</li> </ol> `
	  },
	  {
		question: 'What asset is used for revenue share?',
		answer: `The asset used for revenue share is <span class="font-bold text-primary">MEOW</span>.`
	  }
	];
  
	const size = 300;
	const radius = size / 2;
	const centerX = size / 2;
	const centerY = size / 2;
	const innerRadius = radius * 0.6;
  
	let selectedSegment = null;
  
	function polarToCartesian(centerX, centerY, radius, angleInDegrees) {
	  const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
	  return {
		x: centerX + (radius * Math.cos(angleInRadians)),
		y: centerY + (radius * Math.sin(angleInRadians))
	  };
	}
  
	function describeArc(x, y, radius, startAngle, endAngle, innerRadius) {
	  const start = polarToCartesian(x, y, radius, endAngle);
	  const end = polarToCartesian(x, y, radius, startAngle);
	  const innerStart = polarToCartesian(x, y, innerRadius, endAngle);
	  const innerEnd = polarToCartesian(x, y, innerRadius, startAngle);
	  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
	  return [
		"M", start.x, start.y,
		"A", radius, radius, 0, largeArcFlag, 0, end.x, end.y,
		"L", innerEnd.x, innerEnd.y,
		"A", innerRadius, innerRadius, 0, largeArcFlag, 1, innerStart.x, innerStart.y,
		"Z"
	  ].join(" ");
	}
  
	let cumulativeAngle = 0;
	const paths = segments.map(segment => {
	  const startAngle = cumulativeAngle;
	  const endAngle = cumulativeAngle + (segment.percentage / 100 * 360);
	  cumulativeAngle = endAngle;
	  return {
		d: describeArc(centerX, centerY, radius, startAngle, endAngle, innerRadius),
		fill: segment.color,
		segment
	  };
	});
  
	function handleSegmentClick(segment) {
	  selectedSegment = segment;
	}
  
	function handleKeydown(event, segment) {
	  if (event.key === 'Enter' || event.key === ' ') {
		handleSegmentClick(segment);
	  }
	}
  
	let plans = [
	  { name: "Tier 1", mew: 15000 },
	  { name: "Tier 2", mew: 50000 },
	  { name: "Tier 3", mew: 150000 },
	  { name: "Tier 4", mew: 300000 },
	  { name: "Tier 5", mew: 500000 },
	  { name: "Tier 6", mew: 500000 }
	];
  
	let selectedPlan = plans[0]; // Default to Tier 1
	$: tier = plans.indexOf(selectedPlan) + 1;
  
	function selectPlan(plan) {
	  selectedPlan = plan;
	}
  </script>

<div class="container top-margin text-custom-light mb-5">
    <br>
    <h1 class="section-title text-4xl font-bold text-white text-center pt-2 mb-5">Tokenomics</h1>
	<div class="content">
	  <div class="chart-section">
		<div class="chart-container">
		  <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
			{#each paths as path}
			  <path 
				d={path.d} 
				fill={path.fill} 
				on:click={() => handleSegmentClick(path.segment)}
				on:keydown={(event) => handleKeydown(event, path.segment)}
				tabindex="0"
				role="button"
				aria-label={`${path.segment.name}: ${path.segment.percentage}%`}
			  />
			{/each}
		  </svg>
		  <div class="center-text">
			<span class="amount text-white">1,000,000,000</span>
			<span class="currency font-bold text-primary">MEOW</span>
		  </div>
		</div>
  	
		<div class="allocation-details mt-3">
		  {#each segments as segment}
			<div class="allocation-item" class:selected={selectedSegment === segment}>
			  <div class="color-indicator" style="background-color: {segment.color};"></div>
			  <div class="allocation-text">
				<span class="allocation-name">{segment.name}</span>
				<span class="allocation-percentage">{segment.percentage}%</span>
			  </div>
			</div>
		  {/each}
		</div>
	  </div>
  
	  <div class="tier-section bg-form rounded-lg p-6 ps-10">
		<h3 class="text-xl mb-4 font-bold text-white">Choose your <span class="text-primary">MEOW Tier</span> plan:</h3>
		<div class="tier-buttons mb-6">
		  {#each plans as plan}
		  <button
			class="tier-button {selectedPlan === plan ? 'active' : ''}"
			on:click={() => selectPlan(plan)}
		  >
			{plan.name}
		  </button>
		  {/each}
		</div>
		<div class="tier-details">
		  <div class="tier-action">
			<div>
			  <p class="mb-1 text-gray-200">Lock requirement</p>
			  <p class="mb-0 text-2xl font-bold text-custom-yellow">{selectedPlan.mew.toLocaleString()} MEOW{tier === 6 ? ' + 1 Mew Kitty NFT' : ''}</p>
			</div>
			<a href="/profile"><button class="btn btn-primary btn-big">Lock now</button></a>
		  </div>
		  <div>
			<h4 class="text-lg mb-2">You pay at <b class="text-primary">{selectedPlan.name}</b>:</h4>
			<TierBenefits {tier} />
		  </div>
		</div>
	  </div>
	</div>

	<div class="w-100 bg-form rounded-lg p-6 mt-12">
	  <h3 class="text-3xl mb-4 font-bold text-white">Questions & Answers</h3>
	  <div class="space-y-5">
	  {#each faqs as faq}
		<div class="faq-item bg-bg p-4 rounded-lg">
		  <h4 class="faq-question font-bold text-primary text-lg mb-1">{@html faq.question}</h4>
		  <p class="faq-answer text-white">{@html faq.answer}</p>
		</div>
	  {/each}
	  </div>
	</div>
</div>

  
  <style>
  	:global(ul li::marker) {
    	color: var(--main-color);
  	}	

	.tokenomics-container {
	  padding: 13rem;
	  text-align: center;
	}
  
  
	h2 {
	  font-size: 1.5rem;
	  margin-top: 0;
	}
  
	.content {
	  display: flex;
	  flex-direction: column;
	  align-items: center;
	  gap: 2rem;
	  margin-top: 2rem;
	}
  
	.chart-section {
	  display: flex;
	  flex-direction: column;
	  align-items: center;
	  gap: 1rem;
	}
  
	.chart-container {
	  position: relative;
	  width: 100%;
	  max-width: 300px;
	}
  
	.center-text {
	  position: absolute;
	  top: 50%;
	  left: 50%;
	  transform: translate(-50%, -50%);
	  text-align: center;
	}
  
	.amount {
	  font-size: 1.2rem;
	  font-weight: bold;
	  display: block;
	}
  
	.currency {
	  font-size: 0.9rem;
	}
  
	.allocation-details {
	  display: flex;
	  flex-wrap: wrap;
	  justify-content: center;
	  gap: 1rem;
	}
  
	.allocation-item {
	  display: flex;
	  align-items: center;
	  background-color: var(--forms-bg);
	  padding: 0.5rem;
	  border-radius: 0.5rem;
	  width: 100%;
	}

	@media (min-width: 576px) {
		.allocation-item {
			width: 45%;
		}
	}
  
	.color-indicator {
	  width: 1rem;
	  height: 1rem;
	  border-radius: 50%;
	  margin-right: 0.5rem;
	}
  
	.tier-section {
	  width: 100%;
	  max-width: 600px;
	}
  
	.tier-buttons {
	  display: flex;
	  flex-wrap: wrap;
	  justify-content: center;
	  gap: 0.5rem;
	}
  
	.tier-button {
	  padding: 0.5rem 1rem;
	  border-radius: 0.25rem;
	  background-color: var(--footer);
	  color: #D3D0E7;
	  transition: background-color 0.3s;
	}
  
	.tier-button.active {
	  background-color: var(--main-color);
	  color: var(--background);
	}
  
	.tier-details {
	  display: flex;
	  flex-direction: column;
	  gap: 1rem;
	}
  
	.tier-action {
	  display: flex;
	  flex-wrap: wrap;
	  align-items: center;
	  justify-content: space-between;
	  gap: 1rem;
	}
  
	.lock-button {
	  width: 100%;
	  padding: 0.75rem;
	  border-radius: 0.5rem;
	  font-weight: bold;
	  transition: opacity 0.3s;
	}
  
	.lock-button:hover {
	  opacity: 0.9;
	}
  
	@media (min-width: 768px) {
	  .content {
		flex-direction: row;
		align-items: flex-start;
	  }
  
	  .chart-section {
		flex: 1;
	  }
  
	  .tier-section {
		flex: 1;
	  }
  
	}
  
  </style>