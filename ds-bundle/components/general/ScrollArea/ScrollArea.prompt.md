ScrollArea from readstash. Use via `window.Readstash.ScrollArea` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface ScrollAreaProps {
  /** The threshold in pixels that must be passed before the overflow edge attributes are applied. Accepts a single number for */
  overflowEdgeThreshold?: number | Partial<{ xStart: number; xEnd: number; yStart: number; yEnd: number; }>;
  /** Allows getting a ref to the component instance. Once the component unmounts, React will set `ref.current` to `null` (or  */
  ref?: React.Ref;
  id?: string;
  children?: React.ReactNode;
  /** CSS class applied to the element, or a function that returns a class based on the component's state. */
  className?: string | ((state: ScrollAreaRootState) => string | undefined);
  /** Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a */
  render?: ReactElement<unknown, string | JSXElementConstructor<any>> | ComponentRenderFn<HTMLProps, ScrollAreaRootState>;
  /** Style applied to the element, or a function that returns a style object based on the component's state. */
  style?: CSSProperties | ((state: ScrollAreaRootState) => React.CSSProperties | undefined);
}
```

## Examples

### SavedList

```jsx
() => (
  <ScrollArea className="h-48 w-72 rounded-md border border-border p-3">
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {items.map((t) => (
        <div key={t} style={{ fontSize: 14, color: 'var(--foreground)' }}>{t}</div>
      ))}
    </div>
  </ScrollArea>
)
```
