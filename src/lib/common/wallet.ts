import { createWallet } from 'mew-shared-ui/wallet';
import {
  selected_wallet_ergo,
  connected_wallet_address,
  connected_wallet_addresses
} from '$lib/store/store.ts';
import { showCustomToast } from '$lib/utils/utils.js';
import { resetUserScope } from '$lib/common/userScope.js';

export const wallet = createWallet(() => ({
  selected: selected_wallet_ergo,
  address: connected_wallet_address,
  addresses: connected_wallet_addresses,
  toast: showCustomToast,
  onLeave: resetUserScope
}));

export const { connectWallet, reconnectWallet, disconnectWallet } = wallet;
