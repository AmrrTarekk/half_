import { useQuery } from "@tanstack/react-query";
import { myAuctionsApi } from "../api/myAuctionsApi";

export const MY_AUCTIONS_QUERY_KEY = "myAuctions";

export function useMyAuctions() {
  return useQuery({
    queryKey: [MY_AUCTIONS_QUERY_KEY],
    queryFn: () => myAuctionsApi.getMyAuctions(),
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
