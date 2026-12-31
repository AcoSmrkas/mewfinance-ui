<script lang="ts">
  import { get } from 'svelte/store';
  import { selected_wallet_ergo, connected_wallet_address, mewTier, connected_wallet_addresses } from '$lib/store/store.ts';
  import Tooltip from '$lib/components/common/Tooltip.svelte'; // Import the Tooltip component
  import WalletWindows from 'mew-shared-ui/components/WalletWindows.svelte';
  import { wallet } from '$lib/common/wallet.ts';

  import { fetchConfirmedBalance } from '$lib/api-explorer/explorer.ts';
  import { TOKEN_ID, TOKEN_NAME } from '$lib/common/const.js';
  import { nFormatter, isMobileDevice } from '$lib/utils/utils.js';
  import { truncateAddress } from 'mew-shared-ui/helpers';

  let showWalletsModal = false;
  let balanceInNanoErg = '0';
  let balanceErg = '0.00';
  let paymentTokenBalance = '0.00';
  let showTooltip = false;
  let showAddressChangeModal = false;

  async function disconnect() {
    await wallet.disconnectWallet();
    balanceErg = '0.00';
    paymentTokenBalance = '0.00';
  }

  async function loadBalance(wallet) {
    if (!selected_wallet_ergo || !wallet) {
      return;
    }

    const address = $connected_wallet_address;
    const balanceData =  await fetchConfirmedBalance(address);

    // Drop the result if the user switched address while this was in flight.
    if ($connected_wallet_address !== address) {
      return;
    }

    // Fetch balance from API
    if (!balanceData) {
      throw 'Failed to fetch balance';
    }

    balanceInNanoErg = balanceData.nanoErgs;
    balanceErg = (+balanceInNanoErg / 10 ** 9).toFixed(9);

    // Find payment token
    const paymentToken = balanceData.tokens.find(token => token.tokenId === TOKEN_ID);

    if (paymentToken) {
      paymentTokenBalance = nFormatter(paymentToken.amount / Math.pow(10, paymentToken.decimals), paymentToken.decimals);
    } else {
      paymentTokenBalance = '0.0';
    }
  }

  $: truncatedAddress = $connected_wallet_address ? truncateAddress($connected_wallet_address, 6, 4) : '';
  $: loadBalance($selected_wallet_ergo, $connected_wallet_address);

  function toggleTooltip(e) {
    showTooltip = !showTooltip;

    if (showTooltip) {
      loadBalance($selected_wallet_ergo, $connected_wallet_address);
    }

    e.stopPropagation();
  }

  document.addEventListener('click', function(event) {
    if (showTooltip) {
      showTooltip = false;
    }
});

window.openChangeAddressModal = function() {
    showAddressChangeModal = true;
  }

</script>

<style>
  .wallet-button {
    position: relative;
    display: flex;
    align-items: center;
  }

  .wallet-button button {
    margin-left: 13px;
    margin-right: -2px;
  }

  .wallet-button .toggle-tooltip-button {
    padding: 5px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .wallet-button .toggle-tooltip-button svg {
    width: 24px;
    height: 24px;
  }

  .info-icon-fill {
    fill: var(--background);
  }

  .wallet-hint {
    text-align: center;
    font-size: 0.85rem;
    line-height: 1.4;
    color: var(--text-light);
  }

  .wallet-hint a {
    color: var(--main-color);
    font-weight: 600;
  }
</style>

<div class="wallet-button gap-x-2">
  <Tooltip show={showTooltip} message={$selected_wallet_ergo ? `<b style="color: var(--main-color); display:inline-block; width:100px;">Connection:</b> ${get(selected_wallet_ergo).charAt(0).toUpperCase() + get(selected_wallet_ergo).slice(1).toLowerCase()}\n<b style="color: var(--main-color); display:inline-block; width:100px;">Address:</b> ${truncatedAddress}  <button onclick="openChangeAddressModal()" id="edit-btn" class="inline btn btn-primary ${$connected_wallet_addresses.length > 1 ? '' : 'invisible'}"><i class="fa-solid fa-pen-to-square"></i></button> \n <b style="color: var(--main-color); display:inline-block; width:100px;">ERG:</b> ${nFormatter(balanceErg, 9)}\n <b style="color: var(--main-color); display:inline-block;width:100px;">${TOKEN_NAME}:</b> ${paymentTokenBalance}\n <b style="color: var(--main-color); display:inline-block;width:100px;">${TOKEN_NAME} Tier: </b>${$mewTier}`
                                      : "Connect your wallet to view details."}>
{#if $selected_wallet_ergo}
  <button class="btn btn-secondary" style="text-wrap: nowrap;" on:click={disconnect}>
    Disconnect  <i class="fa-solid fa-wallet"></i>
  </button>
{:else}
  <button class="btn btn-primary" style="text-wrap: nowrap;" on:click={() => (showWalletsModal = true)}>
    Connect  <i class="fa-solid fa-wallet"></i>
  </button>
{/if}
  </Tooltip>
    <button class="toggle-tooltip-button btn btn-info" on:click={toggleTooltip}>
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fill-rule="evenodd" clip-rule="evenodd" d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12ZM15 9C15 10.6569 13.6569 12 12 12C10.3431 12 9 10.6569 9 9C9 7.34315 10.3431 6 12 6C13.6569 6 15 7.34315 15 9ZM12 20.5C13.784 20.5 15.4397 19.9504 16.8069 19.0112C17.4108 18.5964 17.6688 17.8062 17.3178 17.1632C16.59 15.8303 15.0902 15 11.9999 15C8.90969 15 7.40997 15.8302 6.68214 17.1632C6.33105 17.8062 6.5891 18.5963 7.19296 19.0111C8.56018 19.9503 10.2159 20.5 12 20.5Z" fill="#160d25"></path> </g></svg>   </button>
</div>

<WalletWindows {wallet} bind:choosing={showWalletsModal} bind:changing={showAddressChangeModal}>
  <p class="wallet-hint">
    {#if isMobileDevice()}
      ErgoPay works with Ergo Wallet on Android and Terminus on iPhone.<br>
    {:else if !window.ergoConnector || !window.ergoConnector['nautilus']}
      Already have Nautilus? Allow it on this site, then reload.<br>
    {/if}
    <a href="/start" on:click={() => (showWalletsModal = false)}>New to Ergo? Get started</a>
  </p>
</WalletWindows>
