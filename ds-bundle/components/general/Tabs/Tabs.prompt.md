Tabs from readstash. Use via `window.Readstash.Tabs` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface TabsProps {
  /** The value of the currently active `Tab`. Use when the component is controlled. When the value is `null`, no Tab will be  */
  value?: any;
  /** The default value. Use when the component is not controlled. When the value is `null`, no Tab will be active. */
  defaultValue?: any;
  /** The component orientation (layout flow direction). */
  orientation?: "horizontal" | "vertical";
  /** Allows getting a ref to the component instance. Once the component unmounts, React will set `ref.current` to `null` (or  */
  ref?: React.Ref;
  id?: string;
  children?: React.ReactNode;
  /** CSS class applied to the element, or a function that returns a class based on the component's state. */
  className?: string | ((state: TabsRootState) => string | undefined);
  /** Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a */
  render?: ReactElement<unknown, string | JSXElementConstructor<any>> | ComponentRenderFn<HTMLProps, TabsRootState>;
  /** Style applied to the element, or a function that returns a style object based on the component's state. */
  style?: CSSProperties | ((state: TabsRootState) => React.CSSProperties | undefined);
}
```

## Examples

### Library

```jsx
() => (
  <div style={{ maxWidth: 440 }}>
    <Tabs defaultValue="unread">
      <TabsList>
        <TabsTrigger value="unread">Unread</TabsTrigger>
        <TabsTrigger value="all">All</TabsTrigger>
        <TabsTrigger value="archived">Archived</TabsTrigger>
      </TabsList>
      <TabsContent value="unread">
        <p style={{ fontSize: 14, color: 'var(--muted-foreground)', marginTop: 12 }}>6 articles waiting to be read.</p>
      </TabsContent>
      <TabsContent value="all">
        <p style={{ fontSize: 14, color: 'var(--muted-foreground)', marginTop: 12 }}>24 saved articles.</p>
      </TabsContent>
      <TabsContent value="archived">
        <p style={{ fontSize: 14, color: 'var(--muted-foreground)', marginTop: 12 }}>18 archived.</p>
      </TabsContent>
    </Tabs>
  </div>
)
```
