import { z } from 'zod';

export const walletScopes = ['personal', 'family'] as const;

export const walletScopeSchema = z.enum(walletScopes);
export type WalletScope = z.infer<typeof walletScopeSchema>;
