import { createFileRoute } from '@tanstack/react-router'
import { NotYetPage } from '../../page/my-task'

export const Route = createFileRoute('/dashboard/my-task')({
  component: NotYetPage,
})

// function RouteComponent() {
//   return <div>Hello "/dashboard/my_task"!</div>
// }
