// Onfido-style KYC client. In production this would wrap the Onfido
// React Native SDK (or an equivalent like Veriff/Sumsub). Here we simulate
// the shape of the real flow so screens can be wired end-to-end.

import type { KycStatus } from '@/store/kycStore';

type LivenessResult = { ok: boolean; reason?: string };
type DocumentUploadResult = { ok: true; checkId: string } | { ok: false; reason: string };

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function verifyLiveness(): Promise<LivenessResult> {
  // In production: open Onfido liveness flow via native module, capture short
  // video, upload frames, receive a server-side decision. Here we simulate.
  await wait(800);
  return { ok: true };
}

export async function uploadIdDocument(): Promise<DocumentUploadResult> {
  // In production: open expo-camera or Onfido SDK flow, capture front + back
  // of ID or passport, upload, receive a check id for polling.
  await wait(800);
  return { ok: true, checkId: `chk_${Math.random().toString(36).slice(2, 10)}` };
}

export async function pollKycStatus(checkId: string): Promise<KycStatus> {
  // In production: long-poll or subscribe to webhooks. Here we resolve fast.
  await wait(1000);
  return 'approved';
}
