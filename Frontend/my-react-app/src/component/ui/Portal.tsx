import { createPortal } from "react-dom";

type PortalProps = {
  children: React.ReactNode;
};

export const Portal = ({ children }: PortalProps) => {
  const portalRoot = document.getElementById("users-portal");
  if (!portalRoot) return null;

  return createPortal(children, portalRoot);
};
