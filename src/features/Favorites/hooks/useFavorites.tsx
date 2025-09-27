import { useQuery } from "@tanstack/react-query";
import { favoritesApi } from "../api/favoritesApi";

const FAVORITES_QUERY_KEY = "favorites";

function useFavorites() {
  return useQuery({
    queryKey: [FAVORITES_QUERY_KEY],
    queryFn: () => favoritesApi.getFavorites(),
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

export default useFavorites;
