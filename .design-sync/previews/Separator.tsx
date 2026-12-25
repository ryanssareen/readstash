import { Separator } from 'readstash'

export const Horizontal = () => (
  <div style={{ maxWidth: 320 }}>
    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--foreground)' }}>Reading list</div>
    <Separator className="my-3" />
    <div style={{ fontSize: 13, color: 'var(--muted-foreground)' }}>24 saved · 6 unread</div>
  </div>
)

export const Vertical = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, height: 24, fontSize: 13, color: 'var(--muted-foreground)' }}>
    <span>Inbox</span>
    <Separator orientation="vertical" />
    <span>Archive</span>
    <Separator orientation="vertical" />
    <span>Tags</span>
  </div>
)
