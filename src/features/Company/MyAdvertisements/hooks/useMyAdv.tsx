import { useQuery } from "@tanstack/react-query";
import { myAdvApi } from "../api/myAdvApi";

export const MY_ADV_QUERY_KEY = "myAdv";

export function useMyAdv() {
  return useQuery({
    queryKey: [MY_ADV_QUERY_KEY],
    queryFn: () => myAdvApi.getMyAdv(),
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
