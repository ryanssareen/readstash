import { Badge } from 'readstash'

export const Variants = () => (
  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
    <Badge>Unread</Badge>
    <Badge variant="secondary">Tech</Badge>
    <Badge variant="outline">Longform</Badge>
    <Badge variant="destructive">Archived</Badge>
  </div>
)
