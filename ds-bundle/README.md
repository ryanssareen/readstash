# Readstash UI — how to build with this design system

A **shadcn/ui** design system (React + Tailwind v4 + Base UI primitives), neutral
light/dark theme. Components are imported from `window.Readstash` and styled with
Tailwind utilities against shadcn's CSS-variable token system.

## Setup — no provider needed
Components are self-contained (Base UI primitives manage their own state/portals).
The bundled `styles.css` sets the page background (`--background`, white) and the
**Geist** font. Dark mode: add `class="dark"` to a wrapper/`<html>`.

## Styling idiom — Tailwind utilities + shadcn tokens
Standard shadcn token classes (use these exact names):

| Family | Classes |
|---|---|
| Base | `bg-background` / `text-foreground` |
| Surfaces | `bg-card` / `text-card-foreground` · `bg-popover` / `text-popover-foreground` |
| Primary | `bg-primary` / `text-primary-foreground` (near-black in light) |
| Secondary | `bg-secondary` / `text-secondary-foreground` |
| Muted | `bg-muted` / `text-muted-foreground` (subtle text) |
| Accent | `bg-accent` / `text-accent-foreground` |
| Destructive | `bg-destructive` / `text-destructive` |
| Lines | `border-border` · `border-input` · `ring-ring` |

Radius scale from `--radius` (0.625rem): `rounded-sm/md/lg/xl`. Prefer composing
DS components; use utilities for layout glue (flex/grid/gap).

## Components (all in `window.Readstash`)
- **Button** — `variant` `default|secondary|outline|ghost|destructive|link`, `size` `sm|default|lg|icon`.
- **Badge** — `variant` `default|secondary|destructive|outline|ghost|link`.
- **Card** — compose `CardHeader`/`CardTitle`/`CardDescription`/`CardContent`/`CardFooter`/`CardAction`.
- **Input** — native input props; shadcn field styling.
- **Avatar** — `size` `sm|default|lg`; compose `AvatarImage` + `AvatarFallback` (and `AvatarGroup`).
- **Separator** — `orientation` `horizontal|vertical`.
- **Tabs** — compose `Tabs` (`defaultValue`) > `TabsList` > `TabsTrigger value` + `TabsContent value`.
- **ScrollArea** — `orientation`; give it a fixed size and put content inside (pairs with `ScrollBar`).
- **Dialog** — compose `Dialog` > `DialogTrigger` + `DialogContent` (`DialogHeader`/`DialogTitle`/`DialogDescription`/`DialogFooter`/`DialogClose`). Base UI modal.
- **DropdownMenu** — compose `DropdownMenu` > `DropdownMenuTrigger` + `DropdownMenuContent` (`DropdownMenuItem`, `DropdownMenuLabel`, `DropdownMenuSeparator`, checkbox/radio/sub variants).
- `Toaster` (sonner) is also in the bundle (mount once; needs a theme provider for theming).

## Where the truth lives
Read the bound `styles.css` (+ `_ds_bundle.css`) for compiled tokens, and each
component's `<Name>.d.ts` / `<Name>.prompt.md` before composing.

## One idiomatic snippet
```jsx
<Card>
  <CardHeader>
    <CardTitle>The case for slow software</CardTitle>
    <CardDescription>blog.example.com · 12 min read</CardDescription>
  </CardHeader>
  <CardContent className="flex gap-2">
    <Badge variant="secondary">Essay</Badge>
    <Badge variant="outline">Saved today</Badge>
  </CardContent>
  <CardFooter><Button size="sm">Read now</Button></CardFooter>
</Card>
```

# Readstash (readstash@0.1.0)

This design system is the published readstash React library, bundled as a single
browser global. All 10 components are the real upstream code.

## Where things are

- `_ds_bundle.js` — the whole-DS bundle at the project root; loads every component to `window.Readstash`. First line is a `/* @ds-bundle: … */` metadata header.
- `styles.css` — the single stylesheet entry: it `@import`s the tokens, fonts, and component styles (`_ds_bundle.css`). Link this one file.
- `components/<group>/<Name>/<Name>.prompt.md` (example JSX + variants), `<Name>.d.ts` (types), `<Name>.html` (variant grid).
- `tokens/*.css` — CSS custom properties, names verbatim from upstream.
- `fonts/` — `@font-face` files + `fonts.css` (when the package ships fonts).

For a specific component, `read_file("components/<group>/<Name>/<Name>.prompt.md")`.

## Loading

Add these two lines to your page once (React must be on the page first):

```html
<link rel="stylesheet" href="styles.css">
<script src="_ds_bundle.js"></script>
```

Components are then available at `window.Readstash.*`. Mount into a dedicated child node (e.g. `<div id="ds-root">`), not the host page's own React root, so the two trees don't collide:

```jsx
const { Avatar } = window.Readstash;
ReactDOM.createRoot(document.getElementById('ds-root')).render(<Avatar />);
```

## Tokens

92 CSS custom properties from readstash. Names are
preserved verbatim from upstream. They are declared inside `_ds_bundle.css` (this DS ships one compiled stylesheet rather than separate token files).

- **color** (14): `--tw-border-style`, `--tw-shadow-color`, `--tw-inset-shadow-color`, …
- **spacing** (5): `--tw-space-x-reverse`, `--tw-inset-shadow`, `--tw-inset-shadow-alpha`, …
- **typography** (8): `--tw-font-weight`, `--tw-tracking`, `--font-sans`, …
- **radius** (3): `--radius-md`, `--radius-4xl`, `--radius`
- **shadow** (4): `--tw-shadow`, `--tw-shadow-alpha`, `--tw-ring-shadow`, …
- **other** (58): `--tw-translate-x`, `--tw-translate-y`, `--tw-translate-z`, …

## Components

### general
- `Avatar`
- `Badge`
- `Button`
- `Card`
- `Dialog`
- `DropdownMenu`
- `Input`
- `ScrollArea`
- `Separator`
- `Tabs`
