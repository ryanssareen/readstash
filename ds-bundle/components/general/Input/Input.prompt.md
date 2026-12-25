Input from readstash. Use via `window.Readstash.Input` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface InputProps {
  /** Allows getting a ref to the component instance. Once the component unmounts, React will set `ref.current` to `null` (or  */
  ref?: React.Ref;
  className?: string;
  id?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}
```

## Examples

### Default

```jsx
() => (
  <div style={{ maxWidth: 340 }}>
    <Input placeholder="Paste a URL to save…" defaultValue="https://example.com/slow-software" />
  </div>
)
```

### Search

```jsx
() => (
  <div style={{ maxWidth: 340 }}>
    <Input type="search" placeholder="Search your stash" />
  </div>
)
```
