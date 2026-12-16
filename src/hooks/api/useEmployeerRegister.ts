import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { Endpoints } from "../../config/endpoints";
import type { IRegisterEmployeerForm } from "../../types/register.employeer.form";

const useEmployeerRegister = () => {
  const url = Endpoints.backend_url + Endpoints.auth.register;

  const { mutateAsync, isPending, isSuccess } = useMutation({
    mutationKey: ["employeer-register"],
    mutationFn: (data: IRegisterEmployeerForm) =>
      axios.post(url, data, { withCredentials: true }),
  });

  return [mutateAsync, isPending, isSuccess] as const;
};

export default useEmployeerRegister;
