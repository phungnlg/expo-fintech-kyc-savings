import { create } from 'zustand';
import type { LinkedAccount } from '@/services/openBanking';

export type SmartRule = {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  kind: 'round_up' | 'activity' | 'payday_percent' | 'baby_savings';
  config: Record<string, number>;
};

type SavingsState = {
  balance: number;
  linkedAccounts: LinkedAccount[];
  smartRules: SmartRule[];
  addLinkedAccount: (a: LinkedAccount) => void;
  toggleRule: (id: string) => void;
  credit: (amount: number) => void;
};

export const useSavingsStore = create<SavingsState>((set) => ({
  balance: 284.37,
  linkedAccounts: [],
  smartRules: [
    {
      id: 'round_up',
      name: 'Round-ups',
      description: 'Save the spare change from every card transaction',
      enabled: true,
      kind: 'round_up',
      config: { multiplier: 1 },
    },
    {
      id: 'activity',
      name: 'Activity-based',
      description: 'Save 0.50 EUR every time you hit your step goal',
      enabled: false,
      kind: 'activity',
      config: { perTrigger: 0.5 },
    },
    {
      id: 'payday_percent',
      name: 'Payday percentage',
      description: 'Save 5% of every incoming salary transfer',
      enabled: true,
      kind: 'payday_percent',
      config: { percent: 5 },
    },
    {
      id: 'baby_savings',
      name: 'Baby savings',
      description: 'Save 20 EUR every month for your little one',
      enabled: false,
      kind: 'baby_savings',
      config: { monthly: 20 },
    },
  ],
  addLinkedAccount: (a) =>
    set((s) => ({ linkedAccounts: [...s.linkedAccounts, a] })),
  toggleRule: (id) =>
    set((s) => ({
      smartRules: s.smartRules.map((r) =>
        r.id === id ? { ...r, enabled: !r.enabled } : r
      ),
    })),
  credit: (amount) => set((s) => ({ balance: s.balance + amount })),
}));
