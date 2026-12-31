import JSONbig from 'json-bigint';
import axios from 'axios';
import { createExplorer } from 'mew-shared-ui/chain';

const chain = createExplorer({ parse: JSONbig.parse });

export const {
  updateTempBoxes,
  clearTempBoxes,
  fetchBoxes,
  fetchConfirmedBalance,
  getBlockHeight
} = chain;

export async function fetchContractBoxFromTx(txid: string) {
  return (await chain.fetchTx(txid))?.outputs[0] ?? null;
}

export async function fetchAssetInfos(tokenIds) {
  try {
    const url = `https://api.ergexplorer.com/tokens/byId`;
    const response  = await axios.post(url, {ids: tokenIds});

    return response.data.items;
  } catch (e) {
    console.error(e);
    return null;
  }
}
