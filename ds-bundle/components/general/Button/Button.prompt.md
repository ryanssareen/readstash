Button from readstash. Use via `window.Readstash.Button` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface ButtonProps {
  /** Whether the button should be focusable when disabled. */
  focusableWhenDisabled?: boolean;
  /** Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the */
  nativeButton?: boolean;
  /** Allows getting a ref to the component instance. Once the component unmounts, React will set `ref.current` to `null` (or  */
  ref?: React.Ref;
  id?: string;
  children?: React.ReactNode;
  /** CSS class applied to the element, or a function that returns a class based on the component's state. */
  className?: string | ((state: ButtonState) => string | undefined);
  /** Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a */
  render?: ReactElement<unknown, string | JSXElementConstructor<any>> | ComponentRenderFn<HTMLProps, ButtonState>;
  /** Style applied to the element, or a function that returns a style object based on the component's state. */
  style?: CSSProperties | ((state: ButtonState) => React.CSSProperties | undefined);
  variant?: "link" | "default" | "secondary" | "destructive" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "xs" | "icon" | "icon-xs" | "icon-sm" | "icon-lg";
}
```

## Examples

### Variants

```jsx
() => (
  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
    <Button>Save article</Button>
    <Button variant="secondary">Add tag</Button>
    <Button variant="outline">Filter</Button>
    <Button variant="ghost">Skip</Button>
    <Button variant="destructive">Remove</Button>
    <Button variant="link">Open original</Button>
  </div>
)
```

### Sizes

```jsx
() => (
  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
    <Button size="sm">Small</Button>
    <Button>Default</Button>
    <Button size="lg">Large</Button>
  </div>
)
```
