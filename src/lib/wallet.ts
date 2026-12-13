/**
 * Universal token wallet (BUILD-SPEC §3.3), consumed through
 * @crimson-bench/core/wallet. A user buys tokens once and spends them on any
 * app. RFPScribe never meters AI by hand — it goes through this client.
 */
import { getWallet, InsufficientTokensError } from "@crimson-bench/core/wallet";
import { APP_ID } from "./app";

export { InsufficientTokensError };

export function wallet() {
  return getWallet(APP_ID);
}

export function isWalletConfigured(): boolean {
  return wallet().configured;
}

/** Current spendable balance, or 0 when the wallet is unreachable/unset. */
export async function getBalance(userId: string): Promise<number> {
  if (!isWalletConfigured()) return 0;
  try {
    return await wallet().balance(userId);
  } catch {
    return 0;
  }
}
