import { createFileRoute } from '@tanstack/react-router'
import Calendar from '../../component/calander'

export const Route = createFileRoute('/dashboard/calendar')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div className='bg-slate-800 h-screen flex justify-center items-center'><Calendar /></div>
}

