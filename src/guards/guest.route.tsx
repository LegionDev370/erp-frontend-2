import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useGetUser } from "../hooks/api/useGetUser";

interface IProps {
  children: ReactNode;
}
const GuestRoute = ({ children }: IProps) => {
  const [user, isPending] = useGetUser();

  if (isPending) return null;
  if (user) return <Navigate to="/" replace />;

  return children;
};
export default GuestRoute;
