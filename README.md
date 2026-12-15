# PhyoneTee

Online-first family finance tracker for MMK with Burmese and English UI.

## Step 01 · Workspace

Use Node.js 22.23.4 and pnpm 11.25.0. From this directory run

```sh
pnpm install --frozen-lockfile
pnpm -r list --depth 0
```

Both apps should show `@phyonetee/shared` linked to `../../packages/shared`.
The workspace currently contains package manifests and one shared TypeScript type.
The apps are not runnable yet.

- `apps/mobile` will host Expo. Keep the workspace dependency when scaffolding.
- `apps/api` will host NestJS, Drizzle and the Neon database connection.
- `packages/shared` exposes types to both apps. Import with
  `import type { WalletScope } from '@phyonetee/shared'`.

WalletScope describes visibility. The API must check membership and ownership independently.
Keep database credentials in the API only. No local database is planned.
