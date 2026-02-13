import { createFileRoute, redirect } from '@tanstack/react-router'
import { Dashboard } from '../page/dashboard'

export const Route = createFileRoute('/dashboard')({
  beforeLoad:({context})=>{
    if(!context.user){
      throw redirect({to:"/"})
      
    }
  },
  component: Dashboard,
  
})

