import { create } from 'zustand';

export type KycStatus = 'idle' | 'running' | 'approved' | 'rejected' | 'failed';

type KycState = {
  status: KycStatus;
  setStatus: (s: KycStatus) => void;
};

export const useKycStore = create<KycState>((set) => ({
  status: 'idle',
  setStatus: (status) => set({ status }),
}));
