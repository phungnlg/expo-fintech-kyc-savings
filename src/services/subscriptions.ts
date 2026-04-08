// RevenueCat-style subscription client. In production this wraps
// react-native-purchases (RevenueCat) which bridges Apple IAP and
// Google Play Billing behind a single entitlement check.

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function purchasePremium(productId: string): Promise<{ ok: boolean; reason?: string }> {
  await wait(600);
  return { ok: true };
}

export async function restorePurchases(): Promise<{ ok: boolean; message?: string }> {
  await wait(400);
  return { ok: true, message: 'No purchases found.' };
}

export async function isPremiumActive(): Promise<boolean> {
  return false;
}
