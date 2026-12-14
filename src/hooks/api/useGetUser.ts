import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Endpoints } from "../../config/endpoints";
import type { IEmployee } from "../../types/employee.type";

interface GetMeResponse {
  status: boolean;
  message: string;
  data: IEmployee;
}

export const USER_ME_QUERY_KEY = ["user/me"] as const;

export const useGetUser = () => {
  const url = Endpoints.backend_url + Endpoints.auth.me;

  // Bu hook hech qachon o'zi redirect qilmaydi: u Login sahifasida ham
  // ishlatiladi, u yerda /login'ga redirect qilish cheksiz reload beradi.
  // 401 bo'lsa shunchaki null qaytaramiz, qayerga o'tishni komponent hal qiladi.
  const onGetUser = async (): Promise<IEmployee | null> => {
    try {
      const response = await axios.get<GetMeResponse>(url, {
        withCredentials: true,
      });
      return response.data.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        return null;
      }
      throw error;
    }
  };

  const { data, isPending } = useQuery({
    queryKey: USER_ME_QUERY_KEY,
    queryFn: onGetUser,
    retry: false,
    refetchOnWindowFocus: false,
  });

  return [data ?? null, isPending] as const;
};
