import { createRootRoute, createRootRouteWithContext, Outlet } from '@tanstack/react-router'
import { profile } from '../api/taskApi';
import { PageLoader } from '../component/ui/PageLoader';


export interface RouterContext {
  user: {
    name: string;
    email: string;
    avatar?: string;
  } | null;
}

const RootLayout = () => (
  <>
    <Outlet />
    {/* <TanStackRouterDevtools /> */}
  </>
)

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
  pendingComponent: PageLoader,

  beforeLoad: async () => {
    try {
      const user = await profile();
      return { user };
    } catch {
      return { user: null };
    }
  },
});
// export const Route = createRootRoute({ component: RootLayout })

