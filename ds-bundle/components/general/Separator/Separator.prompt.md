Separator from readstash. Use via `window.Readstash.Separator` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface SeparatorProps {
  /** The orientation of the separator. */
  orientation?: "horizontal" | "vertical";
  /** Allows getting a ref to the component instance. Once the component unmounts, React will set `ref.current` to `null` (or  */
  ref?: React.Ref;
  id?: string;
  children?: React.ReactNode;
  /** CSS class applied to the element, or a function that returns a class based on the component's state. */
  className?: string | ((state: SeparatorState) => string | undefined);
  /** Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a */
  render?: ReactElement<unknown, string | JSXElementConstructor<any>> | ComponentRenderFn<HTMLProps, SeparatorState>;
  /** Style applied to the element, or a function that returns a style object based on the component's state. */
  style?: CSSProperties | ((state: SeparatorState) => React.CSSProperties | undefined);
}
```

## Examples

### Horizontal

```jsx
() => (
  <div style={{ maxWidth: 320 }}>
    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--foreground)' }}>Reading list</div>
    <Separator className="my-3" />
    <div style={{ fontSize: 13, color: 'var(--muted-foreground)' }}>24 saved · 6 unread</div>
  </div>
)
```

### Vertical

```jsx
() => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, height: 24, fontSize: 13, color: 'var(--muted-foreground)' }}>
    <span>Inbox</span>
    <Separator orientation="vertical" />
    <span>Archive</span>
    <Separator orientation="vertical" />
    <span>Tags</span>
  </div>
)
```
