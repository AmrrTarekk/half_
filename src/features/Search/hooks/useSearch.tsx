import { useQuery } from "@tanstack/react-query";
import { searchApi } from "../api/searchApi";

export const SEARCH_QUERY_KEY = "search";

export function useSearch(searchInput: string) {
  return useQuery({
    queryKey: [SEARCH_QUERY_KEY, searchInput],
    queryFn: () => searchApi.searchResults(searchInput),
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
