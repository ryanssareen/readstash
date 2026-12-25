import { ScrollArea } from 'readstash'

const items = [
  'The case for slow software', 'How attention works', 'Notes on note-taking',
  'The reading-list paradox', 'Against infinite scroll', 'Tools for thought',
  'On finishing books', 'The cost of context switching',
]

export const SavedList = () => (
  <ScrollArea className="h-48 w-72 rounded-md border border-border p-3">
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {items.map((t) => (
        <div key={t} style={{ fontSize: 14, color: 'var(--foreground)' }}>{t}</div>
      ))}
    </div>
  </ScrollArea>
)
