import { get } from 'svelte/store';
import { selected_wallet_ergo, connected_wallet_address } from "$lib/store/store";
import { formatNumber } from 'mew-shared-ui/helpers';
import { loadTokenIcons, tokenIcons } from 'mew-shared-ui/tokenImages';
import { getChangeAddress, isConnected } from 'mew-shared-ui/wallet';

export { clamp, getCommonBoxIds, hex2a, isMobileDevice } from 'mew-shared-ui/helpers';
export { nftUrl as formatNftUrl, setPlaceholderImage } from 'mew-shared-ui/tokenImages';
export { showToast as showCustomToast } from 'mew-shared-ui/toast';

export const nFormatter = (num) => formatNumber(num);
export const isWalletConected = () => isConnected(get(selected_wallet_ergo));
export const getConnectedWalletAddress = () =>
  getChangeAddress(get(selected_wallet_ergo), get(connected_wallet_address));

export function formatDateStringFromDate(date, time = true) {
  let out = date.toLocaleDateString(getLang());

  if (time) {
    out +=  ', ' + zeroPad(date.getHours(), 2) + ':' + zeroPad(date.getMinutes(), 2) + ':' + zeroPad(date.getSeconds(), 2);
  }

  return out;
}

function zeroPad (num, places) {
	return String(num).padStart(places, '0');
}

function getLang() {
	if (navigator.languages != undefined) {
		return navigator.languages[0];
	}
	
	return navigator.language;
}

// Token icons (id -> iconurl) from ErgExplorer, loaded once for the whole app.
if (typeof window !== 'undefined') loadTokenIcons();

export function getImageUrl(token) {
  let imageUrl;
  
  imageUrl = token.imageLink || tokenIcons.get(token.tokenId) || '/default/token.png';
  //console.log(`Default image: ${imageUrl} for token: ${token.name}`);
  
  return imageUrl;
}

export function destroy(e) {
  jQuery(e.currentTarget).remove();
}

export function parseDate(dateString) {
  const components = dateString.split(/[- :]/);
  return new Date(Date.UTC(
    components[0], components[1] - 1, components[2],
    components[3], components[4], components[5]
  ));
} 

export function getCurrentUTCDate() {
    const currentDate = new Date();
    return new Date(Date.UTC(
        currentDate.getUTCFullYear(), 
        currentDate.getUTCMonth(), 
        currentDate.getUTCDate(),
        currentDate.getUTCHours(),
        currentDate.getUTCMinutes(),
        currentDate.getUTCSeconds()
    ));
}
