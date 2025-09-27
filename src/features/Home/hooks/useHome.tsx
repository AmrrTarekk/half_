import { useQuery } from "@tanstack/react-query";
import { homeApi } from "../api/homeApi";

export const HOME_QUERY_KEY = "home";

export function useHome() {
  return useQuery({
    queryKey: [HOME_QUERY_KEY],
    queryFn: () => homeApi.getHome(),
    retry: (failureCount, error: { code: number; message: string }) => {
      //   throw errorHandler(error);
      //   Don't retry on 401/403 errors
      if (error.code === 401 || error.code === 403 || error.code === 407) {
        return false;
      }
      // Retry up to 3 times for other errors
      return failureCount < 3;
    },
  });
}
