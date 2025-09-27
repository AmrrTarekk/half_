import { useQuery } from "@tanstack/react-query";
import { accountApi } from "../api/accountApi";

export const GET_USER_INFO_QUERY_KEY = "get-user-info";

export function useGetUserInfo() {
  return useQuery({
    queryKey: [GET_USER_INFO_QUERY_KEY],
    queryFn: () => accountApi.getUserInfo(),
    refetchOnMount: true,
    refetchOnWindowFocus: false,
    gcTime: 0,
    staleTime: 0,
    retry: (failureCount, error: { code: number; message: string }) => {
      //   Don't retry on 401/403 errors
      if (error.code === 401 || error.code === 403 || error.code === 407) {
        return false;
      }
      // Retry up to 3 times for other errors
      return failureCount < 3;
    },
  });
}
