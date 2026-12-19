import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type Scope = 'Personal' | 'Family';

interface WalletStore {
  scope: Scope;
  hidden: boolean;
  setScope: (scope: Scope) => void;
  toggleHidden: () => void;
}

export const useWalletStore = create<WalletStore>()(
  persist(
    (set, get) => ({
      scope: 'Family',
      hidden: true,
      setScope: (scope) => set({ scope }),
      toggleHidden: () => set({ hidden: !get().hidden })
    }),
    {
      name: 'wallet-preferences',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ scope, hidden }) => ({ scope, hidden }),
      skipHydration: true,
      merge: (saved, current) => {
        // Show amounts on first launch, but keep them hidden if reading fails.
        if (saved === undefined) return { ...current, hidden: false };
        if (!saved || typeof saved !== 'object') return current;

        return {
          ...current,
          scope: 'scope' in saved && saved.scope === 'Personal' ? 'Personal' : 'Family',
          hidden: !('hidden' in saved && saved.hidden === false)
        };
      }
    }
  )
);
