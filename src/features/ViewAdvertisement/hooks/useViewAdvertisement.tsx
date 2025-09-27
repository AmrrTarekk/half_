import { useQuery } from "@tanstack/react-query";
import { viewAdvertisementApi } from "../api/viewAdvertisementApi";

const VIEW_ADVERTISEMENT_QUERY_KEY = "viewAdvertisement";

function useViewAdvertisement({ id }: { id: number }) {
  return useQuery({
    queryKey: [VIEW_ADVERTISEMENT_QUERY_KEY, id],
    queryFn: () => viewAdvertisementApi.getViewAdvertisement(id),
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

export default useViewAdvertisement;
