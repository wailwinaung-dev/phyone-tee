import { create } from 'zustand';

export type Scope = 'Personal' | 'Family';

interface WalletStore {
  scope: Scope;
  hidden: boolean;
  setScope: (scope: Scope) => void;
  toggleHidden: () => void;
}

export const useWalletStore = create<WalletStore>()((set, get) => ({
  scope: 'Family',
  hidden: false,
  setScope: (scope) => set({ scope }),
  toggleHidden: () => set({ hidden: !get().hidden })
}));
