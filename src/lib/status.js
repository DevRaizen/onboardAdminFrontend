import { Circle, Clock, CircleCheck, ThumbsUp, CircleX } from 'lucide-react'

export const statuses = {
  open: { label: 'Open', icon: Circle },
  in_progress: { label: 'Taking action', icon: Clock },
  done: { label: 'Done', icon: CircleCheck },
  pending: { label: 'Pending', icon: Circle },
  accepted: { label: 'Accepted', icon: ThumbsUp },
  rejected: { label: 'Rejected', icon: CircleX },
}

export const statusSets = {
  tickets: ['open', 'in_progress', 'done'],
  clients: ['pending', 'accepted', 'rejected', 'done'],
}
