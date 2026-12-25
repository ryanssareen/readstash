import { Button } from 'readstash'

export const Variants = () => (
  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
    <Button>Save article</Button>
    <Button variant="secondary">Add tag</Button>
    <Button variant="outline">Filter</Button>
    <Button variant="ghost">Skip</Button>
    <Button variant="destructive">Remove</Button>
    <Button variant="link">Open original</Button>
  </div>
)

export const Sizes = () => (
  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
    <Button size="sm">Small</Button>
    <Button>Default</Button>
    <Button size="lg">Large</Button>
  </div>
)
