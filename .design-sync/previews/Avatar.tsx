import { Avatar, AvatarFallback } from 'readstash'

export const Sizes = () => (
  <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
    <Avatar size="sm"><AvatarFallback>RS</AvatarFallback></Avatar>
    <Avatar><AvatarFallback>JD</AvatarFallback></Avatar>
    <Avatar size="lg"><AvatarFallback>MK</AvatarFallback></Avatar>
  </div>
)
