import { useQuery } from "@tanstack/react-query";
import { auctionsApi } from "../api/auctionsApi";

export const AUCTIONS_QUERY_KEY = "auctions";

export function useAuctions({
  cityId,
  auctionType,
  categoryId,
  page = 1,
}: {
  cityId: number;
  auctionType: string;
  categoryId: number;
  page?: number;
}) {
  return useQuery({
    queryKey: [AUCTIONS_QUERY_KEY, cityId, auctionType, categoryId, page],
    queryFn: () =>
      auctionsApi.getAuctions(cityId, auctionType, categoryId, page),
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
