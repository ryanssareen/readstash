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
