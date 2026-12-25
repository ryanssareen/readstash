Badge from readstash. Use via `window.Readstash.Badge` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface BadgeProps {
  /** Allows getting a ref to the component instance. Once the component unmounts, React will set `ref.current` to `null` (or  */
  ref?: React.Ref;
  className?: string;
  id?: string;
  style?: CSSProperties;
  children?: React.ReactNode;
  /** Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a */
  render?: ReactElement<unknown, string | JSXElementConstructor<any>> | ComponentRenderFn<HTMLProps, {}>;
  variant?: "link" | "default" | "secondary" | "destructive" | "outline" | "ghost";
}
```

## Examples

### Variants

```jsx
() => (
  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
    <Badge>Unread</Badge>
    <Badge variant="secondary">Tech</Badge>
    <Badge variant="outline">Longform</Badge>
    <Badge variant="destructive">Archived</Badge>
  </div>
)
```
