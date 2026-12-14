import { useEffect, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useGetUser } from "../hooks/api/useGetUser";
import { useUserStore } from "../stores/user.store";

interface IProps {
  children: ReactNode;
}
const ProtectedRoute = ({ children }: IProps) => {
  const [user, isPending] = useGetUser();
  const setUser = useUserStore((state) => state.setUser);

  useEffect(() => {
    if (user) setUser(user);
  }, [user, setUser]);

  if (isPending) return null;
  if (!user) return <Navigate to="/login" replace />;

  return children;
};
export default ProtectedRoute;
