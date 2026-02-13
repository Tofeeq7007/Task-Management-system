import { createFileRoute } from '@tanstack/react-router'
import { W_task } from '../../../page/W_task'

export const Route = createFileRoute('/dashboard/workspace/$slug')({
  component: W_task,
})

// function RouteComponent() {
//   return <div>Hello "/dashboard/workspace/$slug"!</div>
// }
