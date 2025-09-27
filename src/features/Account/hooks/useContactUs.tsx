import { useQuery } from "@tanstack/react-query";
import { accountApi } from "../api/accountApi";

export const CONTACT_US_QUERY_KEY = "contact-us";

export function useContactUs() {
  return useQuery({
    queryKey: [CONTACT_US_QUERY_KEY],
    queryFn: () => accountApi.contactUs(),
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
