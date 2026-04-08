// Powens-style DSP2 open banking client. In production this talks to the
// Powens SDK/REST API to initiate PSU consent, perform strong customer
// authentication, and pull read-only account aggregation data.

export type Bank = {
  id: string;
  name: string;
  country: string;
  logo?: string;
};

export type LinkedAccount = {
  id: string;
  bankId: string;
  iban: string;
  type: 'checking' | 'savings';
  balance: number;
  currency: string;
};

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

const BANKS: Bank[] = [
  { id: 'bnp', name: 'BNP Paribas', country: 'FR' },
  { id: 'sg', name: 'Societe Generale', country: 'FR' },
  { id: 'credit_agricole', name: 'Credit Agricole', country: 'FR' },
  { id: 'revolut', name: 'Revolut', country: 'EU' },
  { id: 'n26', name: 'N26', country: 'EU' },
  { id: 'boursorama', name: 'Boursorama', country: 'FR' },
];

export async function listAvailableBanks(): Promise<Bank[]> {
  await wait(300);
  return BANKS;
}

export async function connectBank(bank: Bank): Promise<LinkedAccount | null> {
  // In production: open Powens auth webview, handle PSU consent + SCA,
  // poll until account data is available, return normalized accounts.
  await wait(1000);
  return {
    id: `acc_${bank.id}_${Date.now()}`,
    bankId: bank.id,
    iban: 'FR76 **** **** **** **** **** 042',
    type: 'checking',
    balance: 1834.22,
    currency: 'EUR',
  };
}
