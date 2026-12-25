Avatar from readstash. Use via `window.Readstash.Avatar` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface AvatarProps {
  /** Allows getting a ref to the component instance. Once the component unmounts, React will set `ref.current` to `null` (or  */
  ref?: React.Ref;
  id?: string;
  children?: React.ReactNode;
  /** CSS class applied to the element, or a function that returns a class based on the component's state. */
  className?: string | ((state: AvatarRootState) => string | undefined);
  /** Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a */
  render?: React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | ComponentRenderFn<HTMLProps, AvatarRootState>;
  /** Style applied to the element, or a function that returns a style object based on the component's state. */
  style?: React.CSSProperties | ((state: AvatarRootState) => React.CSSProperties | undefined);
  size?: "default" | "sm" | "lg";
}
```

## Examples

### Sizes

```jsx
() => (
  <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
    <Avatar size="sm"><AvatarFallback>RS</AvatarFallback></Avatar>
    <Avatar><AvatarFallback>JD</AvatarFallback></Avatar>
    <Avatar size="lg"><AvatarFallback>MK</AvatarFallback></Avatar>
  </div>
)
```
