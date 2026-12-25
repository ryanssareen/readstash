import { Tabs, TabsList, TabsTrigger, TabsContent } from 'readstash'

export const Library = () => (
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
