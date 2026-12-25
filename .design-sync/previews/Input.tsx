import { Input } from 'readstash'

export const Default = () => (
  <div style={{ maxWidth: 340 }}>
    <Input placeholder="Paste a URL to save…" defaultValue="https://example.com/slow-software" />
  </div>
)

export const Search = () => (
  <div style={{ maxWidth: 340 }}>
    <Input type="search" placeholder="Search your stash" />
  </div>
)
