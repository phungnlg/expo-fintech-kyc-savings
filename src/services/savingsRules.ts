// Smart rules engine: converts DSP2 transactions into savings triggers.
// Each rule is a pure function so they are easy to unit test.

import type { SmartRule } from '@/store/savingsStore';

export type Transaction = {
  id: string;
  amount: number; // negative for debits, positive for credits
  currency: string;
  date: string;
  category?: 'salary' | 'groceries' | 'transport' | 'leisure' | 'other';
};

export function applyRoundUp(tx: Transaction, multiplier = 1): number {
  if (tx.amount >= 0) return 0;
  const absAmount = Math.abs(tx.amount);
  const rounded = Math.ceil(absAmount);
  return +(rounded - absAmount).toFixed(2) * multiplier;
}

export function applyPaydayPercent(tx: Transaction, percent: number): number {
  if (tx.category !== 'salary' || tx.amount <= 0) return 0;
  return +(tx.amount * (percent / 100)).toFixed(2);
}

export function applyActivityReward(triggerCount: number, perTrigger: number): number {
  return +(triggerCount * perTrigger).toFixed(2);
}

export function applyBabySavings(monthly: number, monthIndex: number, lastApplied: number): number {
  return monthIndex > lastApplied ? monthly : 0;
}

export function runRules(rules: SmartRule[], tx: Transaction): number {
  let total = 0;
  for (const r of rules) {
    if (!r.enabled) continue;
    switch (r.kind) {
      case 'round_up':
        total += applyRoundUp(tx, r.config.multiplier ?? 1);
        break;
      case 'payday_percent':
        total += applyPaydayPercent(tx, r.config.percent ?? 0);
        break;
      case 'activity':
      case 'baby_savings':
        // triggered outside the transaction stream
        break;
    }
  }
  return +total.toFixed(2);
}
