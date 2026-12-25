# design-sync notes — readstash

Next.js app, **shadcn/ui on Tailwind v4** with **Base UI** (`@base-ui/react`)
primitives, `cva`, and the `cn` helper (`@/lib/utils`).

## Build
- `bash .design-sync/build-ds.sh` (cfg.buildCmd): `tsc -p .design-sync/tsconfig.ds.json`
  (extends the app's tsconfig so the `@/` alias resolves for `cn`) → emits to
  `ds-lib/components/ui/*` + `ds-lib/lib/*` (rootDir = src). Then Tailwind v4 CLI
  (`@tailwindcss/cli`) compiles `ds-lib/ds.css` from `.design-sync/ds-input.css`.
- **Entry is `ds-lib/components/ui/index.js`** (nested, because tsc rootDir=src).
  `ds-lib/package.json` `main`/`types` point at `components/ui/index.{js,d.ts}`.
- `cfg.tsconfig` = `"../tsconfig.json"` so esbuild (bundle + previews) resolves `@/`.
- `ds-input.css` mirrors `src/app/globals.css` (@theme + :root + .dark, shadcn tokens
  in oklch) with `source(none)` + explicit `@source` + `@source inline(...)` safelist.
  Keeps `@import "tw-animate-css"` and `@import "shadcn/tailwind.css"`. **Mirror any
  globals.css token change here.**
- Geist + Geist Mono shipped via Google Fonts `@import` (the app sets `--font-*` via
  next/font; undefined in a standalone bundle, so we define them).
- Bundle is ~835KB (Base UI + sonner + lucide inlined — 14 npm packages).

## Component scope
49 exports discovered; **10 carded** (Avatar, Badge, Button, Card, Dialog,
DropdownMenu, Input, ScrollArea, Separator, Tabs). Sub-parts (Card*, Tabs*, Avatar*,
Dialog*, DropdownMenu*, ScrollBar) + `Toaster` excluded from cards via
componentSrcMap=null but remain in `window.Readstash`.
- **8 authored previews** (graded good): Button, Badge, Card, Input, Avatar,
  Separator, Tabs, ScrollArea.
- **2 floor cards** (functional in bundle, author on a later re-sync): **Dialog**,
  **DropdownMenu** — Base UI overlays needing open-state + portal + positioner
  composition; deferred for time.

## Re-sync risks
- Token drift: ds-input.css duplicates globals.css shadcn tokens.
- `@tailwindcss/cli` and Base UI versions are whatever npm installed; pin if needed.
- Dialog/DropdownMenu previews are still authorable — that's the standing follow-up.
- New `ui/` exports auto-include on rebuild (add `export *` to the barrel).
