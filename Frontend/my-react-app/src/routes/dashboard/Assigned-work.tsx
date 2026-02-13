import { createFileRoute } from '@tanstack/react-router'
import { AssignedTaskByAdmin } from '../../page/assigned'

export const Route = createFileRoute('/dashboard/Assigned-work')({
  component: AssignedTaskByAdmin,
})

// function RouteComponent() {
//   return <div>Hello "/dashboard/Assigned-work"!</div>
// }
