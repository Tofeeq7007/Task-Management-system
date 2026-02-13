import { createFileRoute } from '@tanstack/react-router'
import WorkspaceApp from '../../page/workspace'

export const Route = createFileRoute('/dashboard/Workspace')({
  component: WorkspaceApp,
})

