import { useQuery } from "@tanstack/react-query";
import { citiesApi } from "../api/citiesApi";

export const CITIES_QUERY_KEY = "cities";

export function useCities(page: number, search: string) {
  return useQuery({
    queryKey: [CITIES_QUERY_KEY, page, search],
    queryFn: () => citiesApi.getCities(page, search),
    placeholderData: (previousData) => previousData,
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
