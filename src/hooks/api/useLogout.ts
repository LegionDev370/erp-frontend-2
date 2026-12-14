import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { Endpoints } from "../../config/endpoints";
import { useUserStore } from "../../stores/user.store";
import { USER_ME_QUERY_KEY } from "./useGetUser";

const useLogout = () => {
  const url = Endpoints.backend_url + Endpoints.auth.logout;
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const clearUser = useUserStore((state) => state.clearUser);

  const { mutateAsync, isPending } = useMutation({
    mutationKey: ["logout"],
    mutationFn: () => axios.post(url, null, { withCredentials: true }),
    onSuccess: () => {
      queryClient.setQueryData(USER_ME_QUERY_KEY, null);
      clearUser();
      navigate("/login", { replace: true });
    },
  });

  const logout = async () => {
    try {
      await mutateAsync();
    } catch (error) {
      console.log(error);
    }
  };

  return [logout, isPending] as const;
};

export default useLogout;
