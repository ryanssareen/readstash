Card from readstash. Use via `window.Readstash.Card` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface CardProps {
  /** Allows getting a ref to the component instance. Once the component unmounts, React will set `ref.current` to `null` (or  */
  ref?: React.Ref;
  className?: string;
  id?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  size?: "default" | "sm";
}
```

## Examples

### ArticleCard

```jsx
() => (
  <div style={{ maxWidth: 380 }}>
    <Card>
      <CardHeader>
        <CardTitle>The case for slow software</CardTitle>
        <CardDescription>blog.example.com · 12 min read</CardDescription>
      </CardHeader>
      <CardContent>
        <p style={{ fontSize: 14, color: 'var(--muted-foreground)' }}>
          A meditation on building tools that respect attention over engagement.
        </p>
        <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
          <Badge variant="secondary">Essay</Badge>
          <Badge variant="outline">Saved today</Badge>
        </div>
      </CardContent>
      <CardFooter>
        <Button size="sm">Read now</Button>
      </CardFooter>
    </Card>
  </div>
)
```
