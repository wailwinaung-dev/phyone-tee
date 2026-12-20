import AsyncStorage from '@react-native-async-storage/async-storage';
import { walletScopeSchema, type WalletScope } from '@phyonetee/shared';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface WalletStore {
  scope: WalletScope;
  hidden: boolean;
  setScope: (scope: WalletScope) => void;
  toggleHidden: () => void;
}

export const useWalletStore = create<WalletStore>()(
  persist(
    (set, get) => ({
      scope: 'family',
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

        // Older app versions persisted the display label as the scope.
        const rawScope = 'scope' in saved ? saved.scope : undefined;
        const scope = rawScope === 'Personal' || rawScope === 'Family'
          ? rawScope.toLowerCase()
          : rawScope;
        const result = walletScopeSchema.safeParse(scope);

        return {
          ...current,
          scope: result.success ? result.data : current.scope,
          hidden: !('hidden' in saved && saved.hidden === false)
        };
      }
    }
  )
);
