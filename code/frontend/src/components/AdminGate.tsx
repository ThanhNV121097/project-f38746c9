import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useSession } from "../lib/session";

/** The owner's area is for somebody signed in: anyone else is sent to the door. */
export default function AdminGate({ children }: { children: ReactNode }) {
  const session = useSession();
  if (!session) return <Navigate to="/admin/sign-in" replace />;
  return <>{children}</>;
}
